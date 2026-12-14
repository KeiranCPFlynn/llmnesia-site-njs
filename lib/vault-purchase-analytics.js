import { trackEvent } from './analytics.js';
import { basePagePath } from './site-language.js';

const PENDING_CHECKOUT_KEY = 'llmnesia:pending-vault-checkout:v1';
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

// Keep the URL and storage allowlists in sync with the checkout server.
const CHECKOUT_SOURCES = new Set(['payoff', 'popup_card', 'winback']);
const CHECKOUT_ANGLES = new Set(['backup', 'devices', 'phone', 'import', 'milestone', 'winback']);

function attributionProperties(source, angle) {
  return {
    checkout_source: CHECKOUT_SOURCES.has(source) ? source : 'unknown',
    ...(CHECKOUT_ANGLES.has(angle) ? { checkout_angle: angle } : {})
  };
}

export function vaultUrlAttribution(params) {
  return attributionProperties(params.get('src'), params.get('angle'));
}

// Analytics SDKs also read the current URL. Drop invalid or repeated
// attribution parameters before they initialize on Vault purchase pages.
export function cleanVaultAttributionUrl(href) {
  const url = new URL(href);
  if (!/^\/(?:vault|pricing|account)\/?$/.test(basePagePath(url.pathname))) return href;

  const { checkout_source: source, checkout_angle: angle } = vaultUrlAttribution(url.searchParams);
  for (const [key, allowed] of [['src', source === 'unknown' ? undefined : source], ['angle', angle]]) {
    const values = url.searchParams.getAll(key);
    if (!values.length || (values.length === 1 && values[0] === allowed)) continue;
    if (allowed) url.searchParams.set(key, allowed);
    else url.searchParams.delete(key);
  }
  return url.href;
}

function checkoutProperties(plan, source, angle) {
  return {
    surface: 'website_purchase',
    plan: plan === 'monthly' ? 'monthly' : 'annual',
    ...attributionProperties(source, angle)
  };
}

export function clearVaultCheckout() {
  try {
    window.sessionStorage.removeItem(PENDING_CHECKOUT_KEY);
  } catch {
    // Storage may be disabled; billing must continue to work.
  }
}

// Called only after the checkout function supplies a Stripe URL. The account
// binding stays in this tab's storage and is never sent to either provider.
export function trackVaultCheckout({ plan, source, angle, userId }) {
  const properties = checkoutProperties(plan, source, angle);
  try {
    window.sessionStorage.setItem(PENDING_CHECKOUT_KEY, JSON.stringify({
      properties, userId, createdAt: Date.now()
    }));
  } catch {
    // Without storage the return is deliberately unmeasured, not a false sale.
  }
  trackEvent('vault_checkout_started', properties, { beforeNavigation: true });
}

export function trackVaultPurchaseReturn({ checkoutReturn, entitled, userId }) {
  if (checkoutReturn === 'cancelled') {
    clearVaultCheckout();
    return;
  }
  if (checkoutReturn !== 'success' || entitled !== true || !userId) return;

  let pending;
  try {
    pending = JSON.parse(window.sessionStorage.getItem(PENDING_CHECKOUT_KEY));
    if (!pending || pending.userId !== userId) return;
    const age = Date.now() - pending.createdAt;
    if (!Number.isFinite(age) || age < 0 || age > MAX_AGE_MS) {
      clearVaultCheckout();
      return;
    }
    // Consume synchronously before dispatch: polling, refreshes and React's
    // repeated effects must never count the same return twice.
    window.sessionStorage.removeItem(PENDING_CHECKOUT_KEY);
  } catch {
    return;
  }
  trackEvent('vault_purchase_completed', {
    ...checkoutProperties(pending.properties?.plan, pending.properties?.checkout_source, pending.properties?.checkout_angle),
    verification: 'entitled_return'
  }, { waitForReady: true });
}
