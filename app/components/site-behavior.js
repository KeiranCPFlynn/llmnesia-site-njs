'use client';

import { useEffect } from 'react';
import {
  CHROME_WEB_STORE_URL,
  EDGE_ADDONS_URL,
  installStoreForUserAgent
} from '../../lib/site';
import { trackEvent } from '../../lib/analytics';
import { embedUrl } from '../../lib/videos';
import { siteText } from '../../lib/site-copy';
import { languageForPath } from '../../lib/site-language';

export default function SiteBehavior() {
  useEffect(() => {
    const language = languageForPath(window.location.pathname);
    const text = (id) => siteText(id, language);
    const navToggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    const computerLinkDialog = document.getElementById('computer-link-dialog');
    const yearNode = document.getElementById('year');
    const contactForm = document.getElementById('contact-form');
    const contactMessage = document.getElementById('contact-form-message');
    const contactSubmit = document.getElementById('contact-submit');
    const revealNodes = Array.from(document.querySelectorAll('[data-reveal], [data-reveal-stagger]'));
    const kineticPanel = document.querySelector('.kinetic-panel');
    const kineticInput = document.querySelector('[data-kp-input]');
    const kineticInputWrap = document.querySelector('[data-kp-input-wrap]');
    const kineticResults = document.querySelector('[data-kp-results]');
    const kineticCount = document.querySelector('[data-kp-count]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeouts = [];
    let revealObserver = null;

    // Serve Edge users the native Edge Add-ons listing. Chrome remains the
    // server-rendered fallback for crawlers, browsers without JavaScript, and
    // every non-Edge browser. Preserve CTA attribution when swapping stores.
    const { store: installStore, url: installStoreUrl } = installStoreForUserAgent(
      window.navigator.userAgent
    );
    const isDesktopEdge = installStore === 'edge';
    const installLinkSelector = [
      'a[data-install-link]',
      `a[href^="${CHROME_WEB_STORE_URL}"]`,
      `a[href^="${EDGE_ADDONS_URL}"]`
    ].join(',');

    document.querySelectorAll(installLinkSelector).forEach((link) => {
      if (!(link instanceof HTMLAnchorElement)) return;
      // The German guide deliberately offers both stores as explicit choices.
      if (link.dataset.fixedInstallStore) {
        link.dataset.installStore = link.dataset.fixedInstallStore;
        return;
      }

      try {
        const currentUrl = new URL(link.href);
        const storeUrl = new URL(installStoreUrl);
        currentUrl.searchParams.forEach((value, key) => storeUrl.searchParams.set(key, value));
        link.href = storeUrl.toString();
      } catch {
        link.href = installStoreUrl;
      }

      link.dataset.installLink = '';
      link.dataset.installStore = installStore;
      if (isDesktopEdge && link.dataset.edgeLabel) {
        link.textContent = link.dataset.edgeLabel;
      }
    });

    document.documentElement.classList.add('reveal-ready');

    if (revealNodes.length > 0) {
      if ('IntersectionObserver' in window && !prefersReducedMotion) {
        revealObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) {
                return;
              }

              entry.target.classList.add('is-in');
              revealObserver.unobserve(entry.target);
            });
          },
          { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
        );

        revealNodes.forEach((node) => revealObserver.observe(node));
      } else {
        revealNodes.forEach((node) => node.classList.add('is-in'));
      }
    }

    if (kineticPanel && kineticInput && kineticResults && kineticCount) {
      const setTimer = (callback, delay) => {
        const id = window.setTimeout(callback, delay);
        timeouts.push(id);
        return id;
      };

      const labels = {
        chatgpt: 'ChatGPT',
        claude: 'Claude',
        gemini: 'Gemini',
        perplexity: 'Perplexity',
        deepseek: 'DeepSeek',
        characterai: 'Character.AI'
      };

      const data = [
        {
          query: 'mediterranean diet inflammation',
          rows: [
            {
              platform: 'perplexity',
              title: 'Mediterranean diet effects on chronic inflammation markers',
              snippet: 'Multiple cohorts show a mediterranean diet lowers CRP and other inflammation markers.',
              date: '6 days ago'
            },
            {
              platform: 'chatgpt',
              title: 'Build a mediterranean diet meal plan low in inflammation triggers',
              snippet: 'A mediterranean diet built on olive oil, fish, and greens limits inflammation triggers.',
              date: '2 weeks ago'
            },
            {
              platform: 'claude',
              title: 'Summarise this paper on mediterranean diet and inflammation',
              snippet: 'The paper finds mediterranean diet adherence correlates with reduced systemic inflammation.',
              date: '3 weeks ago'
            },
            {
              platform: 'gemini',
              title: 'Track inflammation markers while shifting to a mediterranean diet',
              snippet: 'Check CRP and ESR before and after twelve weeks on a mediterranean diet to see real inflammation change.',
              date: '1 month ago'
            }
          ]
        },
        {
          query: 'wedding speech for my brother',
          rows: [
            {
              platform: 'chatgpt',
              title: 'Wedding speech for my brother — warm, short, a little funny',
              snippet: 'A wedding speech for your brother lands best when one specific memory does the heavy lifting.',
              date: '2 days ago'
            },
            {
              platform: 'claude',
              title: 'Trim this wedding speech for my brother',
              snippet: 'The wedding speech for my brother is sweet but loses energy in the middle paragraph.',
              date: '6 days ago'
            }
          ]
        },
        {
          query: 'Q3 pricing rationale',
          rows: [
            {
              platform: 'chatgpt',
              title: 'Q3 pricing rationale memo for the board',
              snippet: 'The Q3 pricing rationale leans on retention, not net new ARR.',
              date: '2 days ago'
            },
            {
              platform: 'claude',
              title: 'Pressure-test the Q3 pricing rationale',
              snippet: 'The weakest part of the Q3 pricing rationale is the assumed annual mix.',
              date: '5 days ago'
            },
            {
              platform: 'gemini',
              title: 'Compare Q3 pricing rationale against last year',
              snippet: 'Last year the pricing rationale ignored geographic split — Q3 should fix that.',
              date: '2 weeks ago'
            }
          ]
        },
        {
          query: 'kyoto itinerary 5 days',
          rows: [
            {
              platform: 'chatgpt',
              title: 'Kyoto itinerary 5 days with a side trip to Nara',
              snippet: 'A Kyoto itinerary of 5 days fits Higashiyama, Arashiyama, Fushimi, Nara, and a slow day.',
              date: '3 days ago'
            },
            {
              platform: 'perplexity',
              title: 'Kyoto itinerary 5 days for autumn maple season',
              snippet: 'Time a Kyoto itinerary of 5 days to mid-November for peak maples in the eastern hills.',
              date: '1 week ago'
            },
            {
              platform: 'claude',
              title: 'Cut my Kyoto itinerary from 7 days down to 5',
              snippet: 'A 5-day Kyoto itinerary should drop the far day trip and double up Arashiyama in the morning.',
              date: '3 weeks ago'
            },
            {
              platform: 'gemini',
              title: 'Vegetarian food picks for a Kyoto itinerary of 5 days',
              snippet: 'A Kyoto itinerary of 5 days has strong vegetarian options around Daitoku-ji and Nishiki Market.',
              date: '1 month ago'
            }
          ]
        },
        {
          query: 'interview quotes onboarding friction',
          rows: [
            {
              platform: 'claude',
              title: 'Interview quotes about onboarding friction from week 3',
              snippet: 'Three users described onboarding friction around the first import step.',
              date: '4 days ago'
            },
            {
              platform: 'chatgpt',
              title: 'Cluster these interview quotes by friction theme',
              snippet: 'Group the interview quotes so onboarding friction patterns surface clearly.',
              date: '1 week ago'
            },
            {
              platform: 'perplexity',
              title: 'Onboarding friction benchmarks for browser extensions',
              snippet: 'Typical onboarding friction shows up in install, permission, and first-value moments.',
              date: '3 weeks ago'
            }
          ]
        },
        {
          query: 'useReducer typing',
          rows: [
            {
              platform: 'chatgpt',
              title: 'React useReducer typing pattern',
              snippet: 'Use a discriminated union for the action type, then tighten the reducer return.',
              date: '3 days ago'
            },
            {
              platform: 'claude',
              title: 'Generic useReducer with discriminated unions',
              snippet: 'type State = { ... }; type Action handles the useReducer typing safely.',
              date: '1 week ago'
            },
            {
              platform: 'gemini',
              title: 'When useReducer typing beats useState',
              snippet: 'Reach for useReducer when typed updates depend on prior state.',
              date: '2 weeks ago'
            }
          ]
        }
      ];

      let paused = false;

      const setHasQuery = (value) => {
        if (kineticInputWrap) {
          kineticInputWrap.classList.toggle('has-query', value);
        }
      };

      const escapeHtml = (value) =>
        value
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');

      const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      const highlight = (text, query) => {
        const words = query.split(/\s+/).filter((word) => word.length > 1);
        const escapedText = escapeHtml(text);

        if (words.length === 0) {
          return escapedText;
        }

        const matcher = new RegExp(`(${words.map(escapeRegExp).join('|')})`, 'gi');
        return escapedText.replace(matcher, '<mark>$1</mark>');
      };

      const renderEmpty = () => {
        kineticResults.innerHTML = '<div class="kp-empty" data-kp-empty>Type to search across your AI history.</div>';
        kineticCount.textContent = '—';
        setHasQuery(false);
      };

      const renderResults = (query, rows) => {
        kineticResults.innerHTML = '';

        rows.forEach((row, index) => {
          const node = document.createElement('div');
          node.className = 'kp-res';
          node.setAttribute('data-p', row.platform);
          node.innerHTML = `
            <div class="kp-title">${highlight(row.title, query)}</div>
            <div class="kp-snippet">${highlight(row.snippet, query)}</div>
            <div class="kp-meta">
              <span class="kp-pill">${labels[row.platform] || row.platform}</span>
              <span class="kp-date">${escapeHtml(row.date)}</span>
            </div>
          `;
          kineticResults.appendChild(node);
          setTimer(() => {
            node.classList.add('on');
          }, 60 + index * 90);
        });

        kineticCount.textContent = `${rows.length} result${rows.length === 1 ? '' : 's'}`;
      };

      const typeQuery = (query, done) => {
        let charIndex = 0;
        kineticInput.textContent = '';

        const step = () => {
          if (paused) {
            setTimer(step, 200);
            return;
          }

          charIndex += 1;
          kineticInput.textContent = query.slice(0, charIndex);

          if (charIndex === 1) {
            setHasQuery(true);
          }

          if (charIndex < query.length) {
            setTimer(step, 38 + Math.random() * 42);
            return;
          }

          done();
        };

        step();
      };

      if (prefersReducedMotion) {
        kineticInput.textContent = data[0].query;
        setHasQuery(true);
        renderResults(data[0].query, data[0].rows);
      } else {
        let queryIndex = 0;

        const onMouseEnter = () => {
          paused = true;
        };

        const onMouseLeave = () => {
          paused = false;
        };

        kineticPanel.addEventListener('mouseenter', onMouseEnter);
        kineticPanel.addEventListener('mouseleave', onMouseLeave);
        kineticPanel.__llmnesiaKineticCleanup = () => {
          kineticPanel.removeEventListener('mouseenter', onMouseEnter);
          kineticPanel.removeEventListener('mouseleave', onMouseLeave);
        };

        const cycle = () => {
          renderEmpty();
          const item = data[queryIndex % data.length];
          queryIndex += 1;
          typeQuery(item.query, () => {
            setTimer(() => {
              renderResults(item.query, item.rows);
            }, 180);
            setTimer(cycle, 5200);
          });
        };

        setTimer(cycle, 700);
      }
    }

    const onNavToggle = () => {
      if (!navToggle || !nav) {
        return;
      }

      const isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    };

    // Drive in-page anchor scrolls ourselves rather than relying on native
    // fragment navigation. When content reflows mid-scroll (fonts, the Vault
    // purchase widget resolving after the click), the native scroll keeps its
    // stale pixel target and lands short of or past the anchor. Scroll, wait
    // for the animation to finish, then correct any drift.
    const scrollToHash = (hash, smooth) => {
      let id = hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // Keep the raw id; a malformed escape simply will not match.
      }
      const target = document.getElementById(id);
      if (!target) return false;

      const margin = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
      const targetY = () =>
        Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      window.scrollTo({ top: targetY(), behavior: smooth && !reducedMotion ? 'smooth' : 'instant' });
      if (reducedMotion) return true;

      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });

      let settled = false;
      const abort = () => { settled = true; };
      const finish = () => {
        if (settled) return;
        settled = true;
        const drift = targetY() - window.scrollY;
        if (Math.abs(drift) > 1) {
          // instant, not auto: auto resolves to the CSS smooth behavior, and
          // the whole point is to snap to the true landing position.
          window.scrollTo({ top: targetY(), behavior: 'instant' });
        }
      };
      // A manual wheel or touch cancels the correction: the user is driving.
      window.addEventListener('wheel', abort, { passive: true, once: true });
      window.addEventListener('touchstart', abort, { passive: true, once: true });
      if ('onscrollend' in window) {
        window.addEventListener('scrollend', finish, { once: true });
        timeouts.push(window.setTimeout(finish, 1500));
      } else {
        let lastY = window.scrollY;
        let stableFrames = 0;
        let frames = 0;
        const poll = () => {
          if (settled) return;
          const y = window.scrollY;
          stableFrames = y === lastY ? stableFrames + 1 : 0;
          lastY = y;
          if (stableFrames >= 4 || frames > 120) {
            finish();
            return;
          }
          frames += 1;
          window.requestAnimationFrame(poll);
        };
        window.requestAnimationFrame(poll);
      }
      return true;
    };

    const onAnchorClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) {
        return;
      }
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[href^="#"]');
      if (!(link instanceof HTMLAnchorElement)) return;

      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      if (!scrollToHash(hash, true)) return;

      event.preventDefault();
      history.pushState(null, '', hash);
    };
    document.addEventListener('click', onAnchorClick);

    // Arriving with a hash (e.g. /pricing#vault-purchase from the Vault page
    // fallback button): the browser scrolls before fonts and the purchase
    // widget finish laying out, so re-check the landing spot after hydration.
    if (window.location.hash && window.location.hash !== '#') {
      let userMoved = false;
      const markMoved = () => { userMoved = true; };
      window.addEventListener('wheel', markMoved, { passive: true, once: true });
      window.addEventListener('touchstart', markMoved, { passive: true, once: true });
      const correctInitialHash = () => {
        if (!userMoved) scrollToHash(window.location.hash, false);
      };
      timeouts.push(window.setTimeout(correctInitialHash, 400));
      timeouts.push(window.setTimeout(correctInitialHash, 1200));
    }

    const onNavClick = (event) => {
      if (!navToggle || !nav) {
        return;
      }

      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      if (target.tagName === 'A' && window.matchMedia('(max-width: 900px)').matches) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    };

    const onDocumentClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const mobileComputerLink = target.closest('[data-mobile-computer-link]');
      if (mobileComputerLink) {
        const capture = document.querySelector('#main-content .cta-email-capture');
        trackEvent('mobile_send_to_computer_click', {
          destination: capture ? 'inline' : 'dialog'
        });
        const inMenu = nav?.contains(mobileComputerLink);
        if (inMenu) {
          nav.classList.remove('open');
          navToggle?.setAttribute('aria-expanded', 'false');
        }
        if (capture) {
          capture.scrollIntoView({ block: 'center', behavior: prefersReducedMotion ? 'instant' : 'smooth' });
          const input = capture.querySelector('.cta-email-capture__input');
          if (input?.getClientRects().length) input.focus({ preventScroll: true });
          else {
            capture.tabIndex = -1;
            capture.focus({ preventScroll: true });
          }
        } else {
          if (inMenu) navToggle?.focus();
          computerLinkDialog?.showModal();
        }
        return;
      }

      // Prefix match so UTM-tagged CTA links (…?utm_content=copilot) are caught
      // alongside plain install buttons. platform/placement come from the link's
      // UTM params, defaulting to generic/other for untagged buttons.
      const installLink = target.closest(installLinkSelector);
      if (installLink) {
        let platform = 'generic';
        let placement = 'other';
        let campaign = null;
        let slug = null;
        try {
          const params = new URL(installLink.href).searchParams;
          platform = params.get('utm_content') || platform;
          placement = params.get('utm_medium') || placement;
          campaign = params.get('utm_campaign') || null;
          slug = params.get('utm_term') || null;
        } catch {
          // Malformed href — fall back to defaults.
        }
        const store = installLink.getAttribute('data-install-store') || installStore;
        const ctaPosition = installLink.getAttribute('data-install-position');
        if (placement === 'other' && ctaPosition) placement = ctaPosition;
        trackEvent('install_click', { platform, placement, store, ...(ctaPosition && { cta_position: ctaPosition }) });

        const ctaEl = installLink.closest('[data-cta-placement]');
        const ctaPlacement = ctaEl ? ctaEl.getAttribute('data-cta-placement') : 'other';

        // New canonical article-CTA event carrying the intent family and the
        // above/below-fold position. Fires alongside (does not replace) the
        // existing events so current funnels keep working.
        if (ctaEl) {
          const position = ctaPlacement === 'inline' ? 'intro' : 'foot';
          const family = ctaEl.getAttribute('data-cta-family') || 'unknown';
          const ctaSlug = slug || ctaEl.getAttribute('data-cta-slug') || null;
          trackEvent('cta_install_click', {
            family,
            position,
            platform,
            store,
            ...(ctaSlug && { slug: ctaSlug })
          });
        }

        if (campaign === 'blog_install_cta' && slug) {
          trackEvent('blog_install_cta_clicked', { slug, placement: ctaPlacement, store });
        }
        return;
      }

      const videoButton = target.closest('button[data-video-id]');
      if (videoButton) {
        const frame = document.createElement('iframe');
        frame.src = embedUrl(videoButton.getAttribute('data-video-id'));
        frame.title = videoButton.getAttribute('data-video-title') || '';
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen = true;
        videoButton.replaceWith(frame);
        trackEvent('product_video_play', { video: videoButton.getAttribute('data-video-name') });
        return;
      }

      const trackedLink = target.closest('a[data-analytics]');
      if (trackedLink) {
        const eventName = trackedLink.getAttribute('data-analytics');
        if (eventName) {
          const platform = trackedLink.getAttribute('data-analytics-platform');
          const slug = trackedLink.getAttribute('data-analytics-slug');
          trackEvent(eventName, {
            ...(platform && { platform }),
            ...(slug && { slug })
          });
        }
      }
    };

    if (navToggle && nav) {
      navToggle.addEventListener('click', onNavToggle);
      nav.addEventListener('click', onNavClick);
    }

    if (yearNode) {
      yearNode.textContent = String(new Date().getFullYear());
    }

    document.addEventListener('click', onDocumentClick);

    // Pre-fill contact form from URL query params (e.g. from extension report
    // button). The extension passes a full diagnostic report in ?message=;
    // filling the textarea with it buries the user's own description, so the
    // report stays out of the editable box and is merged back on submit.
    let contactReportBody = null;

    const setContactReportMode = (report) => {
      const reportDetails = document.getElementById('contact-report');
      const reportBodyPre = document.getElementById('contact-report-body');
      const messageLabel = contactForm.querySelector('label[for="contact-message"]');
      const messageTextarea = document.getElementById('contact-message');
      if (!reportDetails || !reportBodyPre || !messageTextarea) {
        return;
      }
      if (report) {
        reportBodyPre.textContent = report;
        reportDetails.removeAttribute('hidden');
        if (messageLabel) {
          messageLabel.textContent = text('runtime.contact.label');
        }
        messageTextarea.setAttribute(
          'placeholder',
          text('runtime.contact.placeholder')
        );
      } else {
        reportDetails.setAttribute('hidden', '');
        if (messageLabel) {
          messageLabel.textContent = text('runtime.contact.message');
        }
        messageTextarea.removeAttribute('placeholder');
      }
    };

    if (contactForm) {
      const params = new URLSearchParams(window.location.search);
      // Newer extensions pass the report in the URL fragment: it never
      // reaches the server, so large reports cannot trip edge URL-length
      // limits. Older installed versions still use the query string.
      const fragmentParams = window.location.hash.length > 1
        ? new URLSearchParams(window.location.hash.slice(1))
        : null;
      const prefillMessage =
        (fragmentParams && fragmentParams.get('message')) || params.get('message');
      const prefillSubject =
        (fragmentParams && fragmentParams.get('subject')) || params.get('subject');

      if (prefillSubject) {
        const hiddenSubject = contactForm.querySelector('input[name="subject"]');
        if (hiddenSubject) {
          hiddenSubject.value = prefillSubject;
        }
      }

      if (prefillMessage && prefillMessage.startsWith('=== LLMnesia Diagnostic Report ===')) {
        contactReportBody = prefillMessage;
        setContactReportMode(contactReportBody);
      } else if (prefillMessage) {
        const textarea = document.getElementById('contact-message');
        if (textarea) {
          textarea.value = prefillMessage;
        }
      }

      if (prefillMessage || prefillSubject) {
        contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (contactReportBody) {
          const textarea = document.getElementById('contact-message');
          if (textarea) {
            // The initial-hash corrector re-focuses the #contact section up to
            // 1.2s after load; focus after it settles so the caret stays put.
            timeouts.push(
              window.setTimeout(() => {
                textarea.focus({ preventScroll: true });
                textarea.setSelectionRange(0, 0);
              }, 1400)
            );
          }
        }
      }
    }

    let onContactSubmit = null;

    if (contactForm && contactMessage && contactSubmit) {
      onContactSubmit = async (event) => {
        event.preventDefault();

        contactMessage.textContent = '';
        contactMessage.removeAttribute('data-state');

        if (!(contactForm instanceof HTMLFormElement)) {
          return;
        }

        if (!contactForm.checkValidity()) {
          contactMessage.textContent = text('runtime.contact.complete');
          contactMessage.setAttribute('data-state', 'error');
          contactForm.reportValidity();
          return;
        }

        const action = contactForm.getAttribute('action') || '';
        if (!action) {
          contactMessage.textContent = text('runtime.contact.unconfigured');
          contactMessage.setAttribute('data-state', 'error');
          return;
        }

        const payload = new FormData(contactForm);
        const honeypot = payload.get('botcheck');
        if (typeof honeypot === 'string' && honeypot.trim() !== '') {
          contactForm.reset();
          contactMessage.textContent = text('runtime.contact.sent');
          contactMessage.setAttribute('data-state', 'success');
          return;
        }

        const userMessage = String(payload.get('message') || '');
        if (contactReportBody && !userMessage.trim()) {
          contactMessage.textContent = text('runtime.contact.description');
          contactMessage.setAttribute('data-state', 'error');
          return;
        }

        if (contactReportBody) {
          payload.set('message', `${userMessage.trim()}\n\n${contactReportBody}`);
        }

        contactSubmit.disabled = true;
        contactSubmit.textContent = text('runtime.contact.sending');

        try {
          const response = await fetch(action, {
            method: 'POST',
            body: payload,
            headers: {
              Accept: 'application/json'
            }
          });

          let data = null;
          try {
            data = await response.json();
          } catch {
            data = null;
          }

          if (!response.ok || !data || data.success !== true) {
            throw new Error('Request failed');
          }

          contactForm.reset();
          contactReportBody = null;
          setContactReportMode(null);
          contactMessage.textContent = text('runtime.contact.success');
          contactMessage.setAttribute('data-state', 'success');
          trackEvent('contact_submit');
        } catch {
          contactMessage.textContent = text('runtime.contact.error');
          contactMessage.setAttribute('data-state', 'error');
        } finally {
          contactSubmit.disabled = false;
          contactSubmit.textContent = text('runtime.contact.submit');
        }
      };

      contactForm.addEventListener('submit', onContactSubmit);
    }

    const emailCaptureForm = document.getElementById('email-capture-form');
    const emailCaptureMessage = document.getElementById('email-capture-message');
    const emailCaptureSubmit = document.getElementById('email-capture-submit');
    const emailCaptureFields = document.getElementById('email-capture-fields');
    const emailCaptureSuccess = document.getElementById('email-capture-success');
    const emailCaptureLabel = document.getElementById('email-capture-label');
    const emailCaptureSuccessTitle = document.getElementById('email-capture-success-title');
    const emailCaptureSuccessCopy = document.getElementById('email-capture-success-copy');
    const emailCaptureParams = new URLSearchParams(window.location.search);
    const isVaultUpdatesLanding = emailCaptureParams.get('lead_source') === 'extension_vault_updates';
    const emailCaptureIdleLabel = isVaultUpdatesLanding ? text('runtime.signup.vaultLabel') : text('runtime.signup.idle');

    if (isVaultUpdatesLanding) {
      if (emailCaptureLabel) emailCaptureLabel.textContent = text('runtime.signup.vaultLabel');
      if (emailCaptureSubmit) emailCaptureSubmit.textContent = emailCaptureIdleLabel;
      if (emailCaptureMessage) {
        emailCaptureMessage.textContent = text('runtime.signup.vaultNotice');
      }
      if (emailCaptureSuccessTitle) emailCaptureSuccessTitle.textContent = text('runtime.signup.vaultSuccess');
      if (emailCaptureSuccessCopy) {
        emailCaptureSuccessCopy.textContent = text('runtime.signup.vaultCopy');
      }
    }

    let onEmailCaptureSubmit = null;

    if (
      emailCaptureForm &&
      emailCaptureMessage &&
      emailCaptureSubmit &&
      emailCaptureFields &&
      emailCaptureSuccess
    ) {
      onEmailCaptureSubmit = async (event) => {
        event.preventDefault();

        if (!(emailCaptureForm instanceof HTMLFormElement)) return;
        if (!emailCaptureForm.checkValidity()) {
          emailCaptureForm.reportValidity();
          return;
        }

        const payload = new FormData(emailCaptureForm);
        const honeypot = payload.get('botcheck');
        if (typeof honeypot === 'string' && honeypot.trim() !== '') {
          emailCaptureFields.style.display = 'none';
          emailCaptureSuccess.removeAttribute('hidden');
          return;
        }

        emailCaptureSubmit.disabled = true;
        emailCaptureSubmit.textContent = text('runtime.signup.joining');

        const emailInput = document.getElementById('email-capture-input');
        try {
          const leadSource = emailCaptureParams.get('lead_source') || 'website_homepage';
          const leadContext = emailCaptureParams.get('lead_context') || 'homepage_updates';
          const ecResponse = await fetch('/api/leads', {
            method: 'POST',
            body: JSON.stringify({
              email: emailInput ? emailInput.value.trim() : '',
              source: leadSource,
              context: leadContext,
              captured_at: new Date().toISOString(),
              page_path: window.location.pathname
            }),
            headers: { 'Content-Type': 'application/json' }
          });
          let ecData = null;
          try {
            ecData = await ecResponse.json();
          } catch {
            ecData = null;
          }

          if (!ecResponse.ok || !ecData || ecData.success !== true) {
            throw new Error('failed');
          }

          emailCaptureFields.style.display = 'none';
          emailCaptureSuccess.removeAttribute('hidden');
          trackEvent('email_signup');
        } catch {
          emailCaptureMessage.textContent = text('runtime.signup.error');
          emailCaptureMessage.setAttribute('data-state', 'error');
          emailCaptureSubmit.disabled = false;
          emailCaptureSubmit.textContent = emailCaptureIdleLabel;
        }
      };

      emailCaptureForm.addEventListener('submit', onEmailCaptureSubmit);
    }

    // Delegated handler for the mobile-only email capture inside article CTAs.
    // There can be two per page (intro + foot), so this is class-based rather
    // than bound to a single id like the homepage capture above.
    const onCtaEmailCaptureSubmit = async (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || !form.classList.contains('cta-email-capture__form')) {
        return;
      }

      event.preventDefault();

      const wrap = form.closest('.cta-email-capture');
      const cta = form.closest('[data-cta-placement]');
      const message = form.querySelector('.cta-email-capture__msg');
      const submit = form.querySelector('.cta-email-capture__submit');
      if (submit?.disabled) return;
      const submitLabel = submit?.textContent;
      const emailInput = form.querySelector('.cta-email-capture__input');
      const lead = wrap ? wrap.querySelector('.cta-email-capture__lead') : null;
      const success = wrap ? wrap.querySelector('.cta-email-capture__success') : null;

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const honeypot = new FormData(form).get('botcheck');
      const family = cta ? cta.getAttribute('data-cta-family') || 'unknown' : 'unknown';
      const slug = cta ? cta.getAttribute('data-cta-slug') || '' : '';
      const rawPlacement = cta ? cta.getAttribute('data-cta-placement') : null;
      const position = rawPlacement === 'inline' ? 'intro' : rawPlacement === 'bottom' ? 'foot' : 'other';

      // `emailed` decides which of the two success messages is revealed: the
      // "check your inbox" one only when the install email actually went out,
      // otherwise the fallback that shows the link inline.
      const showSuccess = (emailed) => {
        if (lead) lead.style.display = 'none';
        form.style.display = 'none';
        if (!success) return;

        const result = success.querySelector(
          `[data-capture-result="${emailed ? 'sent' : 'fallback'}"]`
        );
        if (result) result.removeAttribute('hidden');
        success.removeAttribute('hidden');
      };

      if (typeof honeypot === 'string' && honeypot.trim() !== '') {
        // Bots get the sent-copy dead end; nothing was submitted or mailed.
        showSuccess(true);
        return;
      }

      if (submit) {
        submit.disabled = true;
        submit.textContent = text('runtime.contact.sending');
      }
      if (message) {
        message.textContent = form.dataset.idleNote;
        message.removeAttribute('data-state');
      }

      try {
        const response = await fetch('/api/leads', {
          method: 'POST',
          body: JSON.stringify({
            email: emailInput ? emailInput.value.trim() : '',
            source: 'blog_mobile_capture',
            context: slug,
            variant: family,
            captured_at: new Date().toISOString(),
            page_path: window.location.pathname
          }),
          headers: { 'Content-Type': 'application/json' }
        });

        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }

        if (!response.ok || !data || data.success !== true) {
          throw new Error('failed');
        }

        showSuccess(data.emailed === true);
        trackEvent('mobile_email_capture', {
          family,
          position,
          // Separates captures that kept the "we'll email you" promise from
          // those that fell back to showing the link.
          emailed: data.emailed === true,
          ...(slug && { slug })
        });
      } catch {
        if (message) {
          message.textContent = text('runtime.signup.error');
          message.setAttribute('data-state', 'error');
        }
        if (submit) {
          submit.disabled = false;
          submit.textContent = submitLabel;
        }
      }
    };

    document.addEventListener('submit', onCtaEmailCaptureSubmit);

    return () => {
      document.removeEventListener('click', onDocumentClick);
      document.removeEventListener('click', onAnchorClick);
      document.removeEventListener('submit', onCtaEmailCaptureSubmit);

      if (navToggle && nav) {
        navToggle.removeEventListener('click', onNavToggle);
        nav.removeEventListener('click', onNavClick);
      }

      if (contactForm && onContactSubmit) {
        contactForm.removeEventListener('submit', onContactSubmit);
      }

      if (emailCaptureForm && onEmailCaptureSubmit) {
        emailCaptureForm.removeEventListener('submit', onEmailCaptureSubmit);
      }

      if (revealObserver) {
        revealObserver.disconnect();
      }

      if (kineticPanel && typeof kineticPanel.__llmnesiaKineticCleanup === 'function') {
        kineticPanel.__llmnesiaKineticCleanup();
      }

      timeouts.forEach((id) => window.clearTimeout(id));
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);

  return null;
}
