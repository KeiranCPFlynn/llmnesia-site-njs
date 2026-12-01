import { notFound } from 'next/navigation';
import BlogPost from '../../components/blog-post';
import {
  getContentBySlug,
  getCtaProps,
  getDemoForEntry,
  getVideoForEntry,
  getRelatedLinks,
  getStaticParamsForType,
  renderMdxWithCta,
  splitAfterIntro
} from '../../../lib/content';
import { buildPageMetadata, buildOgImageUrl } from '../../../lib/metadata';
import {
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  howToSchema
} from '../../../lib/schema';
import { videoObjectSchema } from '../../../lib/videos';

export function generateStaticParams() {
  return getStaticParamsForType('blog');
}

// All article slugs are part of this deployment.  Do not let arbitrary URLs
// trigger an on-demand render (and an ISR cache entry) before returning 404.
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = getContentBySlug('blog', slug);

  if (!entry) {
    return {};
  }

  return buildPageMetadata({
    title: entry.title,
    description: entry.description,
    canonicalPath: entry.canonicalPath,
    ogType: 'article',
    ogImage: buildOgImageUrl(entry.title, entry.description)
  });
}

function getGuideLoop({ platform, family, slug }) {
  if (family === 'loss' || family === 'export') return 'search';
  if (platform === 'google-ai-mode') return 'google-ai-mode';
  if (platform === 'claude-code' || platform === 'zcode' || /(?:^|-)codex(?:-|$)/.test(slug)) {
    return 'coding';
  }
  return 'search';
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const entry = getContentBySlug('blog', slug);

  if (!entry) {
    notFound();
  }

  const ctaProps = getCtaProps(entry);
  const guideLoop = getGuideLoop(ctaProps);
  const inline = Boolean(splitAfterIntro(entry.content));
  const demo = getDemoForEntry(entry);
  const video = getVideoForEntry(entry);
  const body = await renderMdxWithCta(entry.content, { ...ctaProps, guideLoop: inline ? guideLoop : null }, {
    demoScenes: demo ? demo.scenes : null,
    video
  });
  const breadcrumb = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: entry.title, path: entry.canonicalPath }
  ];

  const schemas = [
    articleSchema(entry),
    breadcrumbSchema(breadcrumb)
  ];

  if (Array.isArray(entry.faq) && entry.faq.length > 0) {
    schemas.push(faqSchema(entry));
  }

  const videoSchema = video ? videoObjectSchema(video) : null;
  if (videoSchema) {
    schemas.push(videoSchema);
  }

  const howTo = howToSchema(entry);
  if (howTo) {
    schemas.push(howTo);
  }

  return (
    <BlogPost
      entry={entry}
      body={body}
      breadcrumb={breadcrumb}
      schemas={schemas}
      relatedLinks={getRelatedLinks(entry)}
      ctaProps={{ ...ctaProps, guideLoop: inline ? null : guideLoop }}
    />
  );
}
