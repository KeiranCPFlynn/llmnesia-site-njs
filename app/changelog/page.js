import SiteChrome from '../components/site-chrome';
import { buildPageMetadata } from '../../lib/metadata';
import releases from '../data/changelog.json';
import ChangelogBrowser from './changelog-browser';

export const metadata = buildPageMetadata({
  title: 'LLMnesia Changelog — What\'s New',
  description:
    'Release notes and updates for LLMnesia: the browser extension, Vault web app, @llmnesia/mcp server, and local agent helper. Newest releases first.',
  canonicalPath: '/changelog'
});

export default function ChangelogPage() {
  // Entries flagged `published: false` are staged but hidden — flip the flag
  // (or delete it) in app/data/changelog.json to make a release public.
  // Keep release drafts out of production, but include them in local previews
  // so they can be reviewed before the store release is approved.
  const published = releases.filter(
    (release) => process.env.NODE_ENV !== 'production' || release.published !== false
  );

  return (
    <SiteChrome>
      <main id="main-content" className="section container changelog-main">
        <ChangelogBrowser releases={published} />
      </main>
    </SiteChrome>
  );
}
