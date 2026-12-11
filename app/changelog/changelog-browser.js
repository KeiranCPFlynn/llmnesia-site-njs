'use client';

import { useEffect, useMemo, useState } from 'react';
import InstallLink from '../components/install-link';

const PRODUCTS = [
  { id: 'extension', label: 'Browser extension' },
  { id: 'pwa', label: 'Vault web app' },
  { id: 'mcp', label: 'MCP server' },
  { id: 'helper', label: 'Local helper' },
  { id: 'all', label: 'All products' }
];

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function formatShortDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    month: 'short',
    day: 'numeric'
  });
}

function releaseId(release) {
  const product = release.product || 'extension';
  const v = release.version.replace(/\./g, '-');
  return product === 'extension' ? `v-${v}` : `v-${product}-${v}`;
}

// Bucket the newest-first list into groups anchored by a `major` release.
// (See page.js history: minors buffer above their major anchor.)
function groupReleases(published) {
  const groups = [];
  let buffer = [];

  for (const release of published) {
    if (release.major) {
      groups.push({ type: 'major', anchor: release, minors: buffer });
      buffer = [];
    } else {
      buffer.push(release);
    }
  }

  if (buffer.length) {
    groups.push({ type: 'earlier', anchor: null, minors: buffer });
  }

  return groups;
}

function FullEntry({ release, badge, className }) {
  return (
    <article className={`changelog-entry ${className || ''}`} id={releaseId(release)}>
      <div className="changelog-entry-meta">
        {release.product !== 'pwa' && <span className="changelog-version">v{release.version}</span>}
        <time className="changelog-date" dateTime={release.date}>
          {formatDate(release.date)}
        </time>
        {badge && <span className="changelog-badge">{badge}</span>}
      </div>
      <div className="changelog-entry-body">
        <h2 className="changelog-title">{release.title}</h2>

        {release.summary && <p className="changelog-summary">{release.summary}</p>}

        {release.features && (
          <div className="changelog-features">
            {release.features.map((feature, i) => (
              <div className="changelog-feature" key={i}>
                <h3>{feature.name}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        )}

        {release.highlights && (
          <ul className="changelog-highlights">
            {release.highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}

        {release.more && (
          <div className="changelog-more">
            <p className="changelog-more-label">Also in this release</p>
            <ul className="changelog-highlights">
              {release.more.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}

function MinorEntry({ release }) {
  return (
    <details className="changelog-minor" id={releaseId(release)}>
      <summary className="changelog-minor-summary">
        <span className="changelog-minor-version">v{release.version}</span>
        <time className="changelog-minor-date" dateTime={release.date}>
          {formatShortDate(release.date)}
        </time>
        <span className="changelog-minor-title">{release.title}</span>
        <span className="changelog-minor-chevron" aria-hidden="true" />
      </summary>
      <div className="changelog-minor-body">
        {release.summary && <p className="changelog-summary">{release.summary}</p>}
        {release.highlights && (
          <ul className="changelog-highlights">
            {release.highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
        {release.more && (
          <div className="changelog-more">
            <p className="changelog-more-label">Also in this release</p>
            <ul className="changelog-highlights">
              {release.more.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </details>
  );
}

function ChangelogBrowserInner({ releases }) {
  // The default (extension) view is server-rendered; the ?product= filter is
  // applied on the client after mount so static exports keep full HTML.
  const [active, setActive] = useState('extension');

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('product');
    if (param && PRODUCTS.some((p) => p.id === param)) setActive(param);
  }, []);

  const byProduct = useMemo(() => {
    const map = { extension: [], pwa: [], mcp: [], helper: [] };
    for (const release of releases) {
      map[release.product || 'extension'].push(release);
    }
    return map;
  }, [releases]);

  const counts = {
    extension: byProduct.extension.length,
    pwa: byProduct.pwa.length,
    mcp: byProduct.mcp.length,
    helper: byProduct.helper.length,
    all: releases.length
  };

  const filtered =
    active === 'all'
      ? [...releases].sort((a, b) => b.date.localeCompare(a.date))
      : byProduct[active];

  const latest = filtered[0];
  const groups = active === 'extension' ? groupReleases(filtered) : null;

  return (
    <>
      <nav className="changelog-tabs" aria-label="Filter releases by product">
        {PRODUCTS.map((p) => (
          <a
            key={p.id}
            href={p.id === 'extension' ? '/changelog' : `/changelog?product=${p.id}`}
            className={`changelog-tab${active === p.id ? ' is-active' : ''}`}
            aria-current={active === p.id ? 'true' : undefined}
          >
            {p.label}
            <span className="changelog-tab-count">{counts[p.id]}</span>
          </a>
        ))}
      </nav>

      <header className="changelog-hero">
        <div>
          <p className="content-index-kicker">Release notes</p>
          <h1>
            What&apos;s <span className="text-gradient">New</span>
          </h1>
          <p>
            Product updates, platform fixes, and reliability improvements for LLMnesia. Newest
            releases are listed first.
          </p>
        </div>
        <div className="changelog-hero-panel">
          <span className="changelog-panel-label">
            Latest {active === 'all' ? 'release' : PRODUCTS.find((p) => p.id === active).label.toLowerCase()}
          </span>
          {latest.product === 'pwa'
            ? <strong><time dateTime={latest.date}>{formatDate(latest.date)}</time></strong>
            : <><strong>v{latest.version}</strong><time dateTime={latest.date}>{formatDate(latest.date)}</time></>}
          {active === 'pwa' && (
            <a className="button button-small" href="https://vault.llmnesia.com">
              Open Vault
            </a>
          )}
          {active === 'extension' && <InstallLink className="button button-small" />}
          {active === 'mcp' && (
            <a
              className="button button-small"
              href="https://www.npmjs.com/package/@llmnesia/mcp"
              target="_blank"
              rel="noreferrer"
            >
              npm
            </a>
          )}
          {active === 'helper' && (
            <a
              className="button button-small"
              href="https://www.npmjs.com/package/@llmnesia/local-agent-host"
              target="_blank"
              rel="noreferrer"
            >
              npm
            </a>
          )}
        </div>
      </header>

      <div className="changelog-layout">
        <aside className="changelog-rail" aria-label="Release index">
          <p className="changelog-rail-label">Releases</p>
          <ol className="changelog-rail-groups">
            {groups
              ? groups.map((group) => (
                  <li key={group.anchor ? group.anchor.version : 'earlier'}>
                    {group.type === 'major' ? (
                      <a
                        href={`#${releaseId(group.anchor)}`}
                        className="changelog-rail-anchor changelog-rail-anchor--major"
                      >
                        <span>v{group.anchor.version}</span>
                        <time dateTime={group.anchor.date}>
                          {formatShortDate(group.anchor.date)}
                        </time>
                      </a>
                    ) : (
                      <p className="changelog-rail-heading">Earlier releases</p>
                    )}
                    {group.minors.length > 0 && (
                      <ol className="changelog-rail-minors">
                        {group.minors.map((release) => (
                          <li key={release.version}>
                            <a href={`#${releaseId(release)}`} className="changelog-rail-anchor">
                              <span>v{release.version}</span>
                              <time dateTime={release.date}>
                                {formatShortDate(release.date)}
                              </time>
                            </a>
                          </li>
                        ))}
                      </ol>
                    )}
                  </li>
                ))
              : filtered.map((release) => (
                  <li key={`${release.product}-${release.version}`}>
                    <a href={`#${releaseId(release)}`} className="changelog-rail-anchor">
                      {release.product !== 'pwa' && <span>v{release.version}</span>}
                      <time dateTime={release.date}>{formatShortDate(release.date)}</time>
                    </a>
                  </li>
                ))}
          </ol>
        </aside>

        <div className="changelog-list">
          {groups
            ? groups.map((group) => (
                <section
                  className="changelog-group"
                  key={group.anchor ? group.anchor.version : 'earlier'}
                >
                  {group.type === 'major' ? (
                    <FullEntry
                      release={group.anchor}
                      badge="Major release"
                      className="is-major"
                    />
                  ) : (
                    <header className="changelog-group-header">
                      <h2>Earlier releases</h2>
                      <p>Incremental updates from the 0.1 series.</p>
                    </header>
                  )}

                  {group.minors.length > 0 && (
                    <div className="changelog-since">
                      {group.type === 'major' && (
                        <p className="changelog-since-label">Since this release</p>
                      )}
                      <div className="changelog-minor-list">
                        {group.minors.map((release) => (
                          <MinorEntry release={release} key={release.version} />
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              ))
            : filtered.map((release, i) => (
                <FullEntry
                  release={release}
                  key={`${release.product}-${release.version}`}
                  className={i === 0 ? 'is-major' : ''}
                />
              ))}
        </div>
      </div>
    </>
  );
}

export default function ChangelogBrowser({ releases }) {
  return <ChangelogBrowserInner releases={releases} />;
}
