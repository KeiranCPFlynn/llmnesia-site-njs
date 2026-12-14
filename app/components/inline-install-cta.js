import ComputerLinkCapture from './computer-link-capture';
import InstallLink from './install-link';
import GuideInstallLoop from './guide-install-loop';
import { CTA_OVERFLOW } from '../../lib/platforms';

// Friendly display names for the platforms LLMnesia supports. Keys match the
// platform tokens produced by getCtaProps() in lib/content.js. Unsupported
// platforms are intentionally absent so their pages get generic, non-committal
// copy rather than a false "search your <platform>" claim.
const PLATFORM_LABELS = {
  copilot: 'Microsoft Copilot',
  chatgpt: 'ChatGPT',
  claude: 'Claude',
  'claude-code': 'Claude Code',
  zcode: 'ZCode',
  gemini: 'Gemini',
  deepseek: 'DeepSeek',
  grok: 'Grok',
  perplexity: 'Perplexity',
  mistral: 'Mistral',
  qwen: 'Qwen',
  kimi: 'Kimi',
  'ai-studio': 'Google AI Studio',
  'google-ai-mode': 'Google AI Mode',
  'character-ai': 'Character.AI',
  'meta-ai': 'Meta AI'
};

// A person who searches for recovery help has two materially different needs:
// their chat may only be hidden, or it may be permanently deleted. Give them a
// fast route to rule out the first case before presenting prevention for future
// conversations. Each link stays platform-specific where we have a matching
// guide; the generic guide is deliberately used for broad loss articles.
const RECOVERY_SEARCH_GUIDES = {
  chatgpt: {
    href: '/blog/find-old-chatgpt-conversations',
    label: 'Not sure it was deleted? Find an older ChatGPT chat first.'
  },
  claude: {
    href: '/blog/how-to-find-old-claude-conversations',
    label: 'Not sure it was deleted? Find an older Claude chat first.'
  },
  'claude-code': {
    href: '/blog/how-to-find-an-old-claude-code-conversation',
    label: 'Not sure the session was deleted? Find an older Claude Code session first.'
  },
  gemini: {
    href: '/blog/how-to-find-old-gemini-conversations',
    label: 'Not sure it was deleted? Find an older Gemini chat first.'
  },
  grok: {
    href: '/blog/how-to-find-old-grok-conversations',
    label: 'Not sure it was deleted? Find an older Grok chat first.'
  },
  deepseek: {
    href: '/blog/how-to-find-old-deepseek-conversations',
    label: 'Not sure it was deleted? Find an older DeepSeek chat first.'
  },
  perplexity: {
    href: '/blog/how-to-find-old-perplexity-conversations',
    label: 'Not sure it was deleted? Find an older Perplexity thread first.'
  },
  copilot: {
    href: '/blog/how-to-find-old-microsoft-copilot-conversations',
    label: 'Not sure it was deleted? Find an older Copilot chat first.'
  },
  mistral: {
    href: '/blog/how-to-find-old-mistral-conversations',
    label: 'Not sure it was deleted? Find an older Mistral chat first.'
  },
  qwen: {
    href: '/blog/how-to-find-old-qwen-conversations',
    label: 'Not sure it was deleted? Find an older Qwen chat first.'
  },
  kimi: {
    href: '/blog/how-to-find-old-kimi-conversations',
    label: 'Not sure it was deleted? Find an older Kimi chat first.'
  },
  'character-ai': {
    href: '/blog/how-to-find-old-character-ai-conversations',
    label: 'Not sure it was deleted? Find an older Character.AI chat first.'
  }
};

const GENERIC_RECOVERY_SEARCH_GUIDE = {
  href: '/blog/why-cant-i-find-my-old-ai-conversations',
  label: 'Not sure it was deleted? Check the common reasons old AI chats go missing.'
};

// Returns a single framing sentence tuned to the page's intent family and, where
// known, its platform — so the CTA speaks to why the reader is on this page.
// Families come from getCtaFamily() in lib/content.js. Copy is plain and direct:
// no em dashes, no hype words.
function buildCopy(platform, family) {
  const label = PLATFORM_LABELS[platform];
  if (platform === 'character-ai') {
    return 'Keep your Character.AI stories readable and searchable. Save a private copy of accessible chats with LLMnesia, and keep a separate backup of anything irreplaceable.';
  }

  if (platform === 'ai-studio') {
    return 'Save an open Google AI Studio chat with one click, then search its text locally alongside your other AI chats. AI Studio capture is manual.';
  }

  // Claude Code is a local source, not a website LLMnesia crawls, so the generic
  // "chats" / "even after one is deleted" framing does not fit. Speak to sessions
  // that live on the reader's own machine across the terminal, VS Code, and the
  // desktop app.
  if (platform === 'claude-code') {
    if (family === 'loss') {
      return `Install LLMnesia free so you never lose a Claude Code session again. It indexes your local sessions — from the terminal, the VS Code extension, and the desktop app — into one search, and lets you jump straight back into any of them.`;
    }
    return `Search every Claude Code session you have ever run — from the terminal, the VS Code extension, and the desktop app — from one box, indexed locally on your device alongside ChatGPT, Claude, Gemini and ${CTA_OVERFLOW} more.`;
  }

  // ZCode is also a local coding agent, not a website LLMnesia crawls, so the
  // generic "chats" / deletion framing does not fit there either. Speak to the
  // sessions sitting on the reader's machine.
  if (platform === 'zcode') {
    if (family === 'loss') {
      return `Install LLMnesia free so you never lose track of a ZCode session again. It indexes the ZCode sessions on your machine into one search, so what you already worked through stays findable.`;
    }
    return `Search every ZCode session on your machine from one box, indexed locally on your device, alongside your Claude Code, Codex and Mistral Vibe sessions and your web AI chats.`;
  }

  if (family === 'loss') {
    return label
      ? `Prevent the next loss. LLMnesia saves and indexes every future ${label} chat locally as you use it, so a later deletion does not erase your searchable copy.`
      : `Prevent the next loss. LLMnesia saves and indexes future AI chats locally as you use them, so a later deletion does not erase your searchable copy.`;
  }

  if (family === 'export') {
    return label
      ? `Skip the manual export. LLMnesia saves and indexes every ${label} conversation locally as you go, so you always own a copy.`
      : `Skip the manual export. LLMnesia saves and indexes every AI conversation locally as you go, so you always own a copy.`;
  }

  if (family === 'reliability') {
    return label
      ? `Never depend on ${label}'s servers for your history. LLMnesia keeps your own copy, indexed locally on your device.`
      : `Never depend on their servers for your history. LLMnesia keeps your own copy, indexed locally on your device.`;
  }

  if (family === 'privacy') {
    return label
      ? `LLMnesia indexes your ${label} chats locally, on your own device. Nothing is uploaded, so there is nothing on a server for an employer, IT admin, or anyone else to pull.`
      : `LLMnesia indexes your AI chats locally, on your own device. Nothing is uploaded, so there is nothing on a server for an employer, IT admin, or anyone else to pull.`;
  }

  // capability (search / organize / general) — the default family.
  return label
    ? `Search every ${label} chat you have ever had, instantly and locally, alongside ChatGPT, Claude, Gemini and ${CTA_OVERFLOW} more.`
    : `Search every ChatGPT, Claude and Gemini chat you have ever had, instantly and locally.`;
}

const MOBILE_GUIDE_COPY = {
  loss: 'Keep a copy of chats you can still open.',
  export: 'Keep a searchable copy of the conversations you want to keep.',
  reliability: 'Keep a local copy of chats you can open now.',
  privacy: 'Keep and search your saved AI chats on your own device.',
  capability: 'Find and search your saved AI chats in one place.'
};

const MOBILE_CHARACTER_AI_COPY = {
  loss: 'Start with the conversations you can still open.',
  export: 'Keep a searchable copy of the stories you want to revisit.',
  reliability: 'Start with the stories you can open now.',
  privacy: 'Keep your saved stories and searches on your own device.',
  capability: 'Find and search your saved stories in one place.'
};

export default function InlineInstallCta({
  platform = null,
  family = 'capability',
  placement = 'inline',
  slug = null,
  headline = null,
  buttonLabel = null,
  guideLoop = null
}) {
  const framing = headline || buildCopy(platform, family);
  const mobileLead = platform === 'character-ai'
    ? `Save your Character.AI chats on your computer. ${MOBILE_CHARACTER_AI_COPY[family] || MOBILE_CHARACTER_AI_COPY.capability}`
    : MOBILE_GUIDE_COPY[family] || MOBILE_GUIDE_COPY.capability;
  const recoveryGuide = RECOVERY_SEARCH_GUIDES[platform] || GENERIC_RECOVERY_SEARCH_GUIDE;
  const showRecoveryGuide =
    family === 'loss' && placement === 'inline' && recoveryGuide.href !== `/blog/${slug}`;
  // Readers on loss/export pages have the exact permanent-backup pain Vault
  // solves, so surface a single subordinate teaser to them only. Other families
  // stay untouched, keeping the demo/CTA-order experiment on capability pages clean.
  const showVaultTeaser = family === 'loss' || family === 'export';
  const utm = {
    utm_source: 'blog',
    utm_medium: 'inline_cta',
    utm_campaign: 'blog_install_cta',
    // Segments installs by which page's CTA converted (e.g. copilot vs generic).
    utm_content: platform || 'generic',
    ...(slug && { utm_term: slug })
  };

  const action = (
    <>
      {/* Desktop: lead with the native store for the visitor's browser. */}
      <div className="inline-install-cta__desktop">
        <InstallLink className="button button-large" utm={utm}>
          {buttonLabel || 'Add to Chrome, free'}
        </InstallLink>
        <p className="inline-install-cta__note">For Chrome and Edge on a computer. {platform === 'character-ai' ? 'Free local search. Optional encrypted Vault sync.' : 'No account. No cloud. Your chats stay local.'}</p>
      </div>

      {/* Mobile: install is a dead end, so capture an email to send the link. */}
      <ComputerLinkCapture
        lead={mobileLead}
        buttonLabel="Send me the install link"
        note="Open the link in Chrome or Edge on your computer."
        utm={{
          utm_source: 'blog',
          utm_medium: 'mobile_capture_fallback',
          utm_campaign: 'mobile_install_link',
          ...(slug && { utm_term: slug })
        }}
      />
    </>
  );

  return (
    <aside
      className="inline-install-cta"
      aria-label="Install LLMnesia"
      data-cta-placement={placement}
      data-cta-family={family}
      {...(slug && { 'data-cta-slug': slug })}
    >
      <div className="inline-install-cta__body">
        <p className="inline-install-cta__title">{framing}</p>
        {showRecoveryGuide && (
          <a
            className="inline-install-cta__recovery-route"
            href={recoveryGuide.href}
            data-analytics="recovery_search_guide_click"
            data-analytics-platform={platform || 'generic'}
            {...(slug && { 'data-analytics-slug': slug })}
          >
            {recoveryGuide.label} <span aria-hidden="true">→</span>
          </a>
        )}
      </div>

      {guideLoop ? (
        <GuideInstallLoop family={family} loop={guideLoop} placement={placement} slug={slug}>
          {action}
        </GuideInstallLoop>
      ) : (
        <div className="inline-install-cta__action">{action}</div>
      )}

      {showVaultTeaser && (
        <p className="inline-install-cta__vault" data-cta-vault={family}>
          Want it backed up and synced everywhere, automatically?{' '}
          <a href="/vault?utm_source=blog&utm_medium=inline_cta&utm_campaign=blog_vault_teaser">
            See LLMnesia Vault →
          </a>
        </p>
      )}
    </aside>
  );
}
