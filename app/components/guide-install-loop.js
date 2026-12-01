'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../../lib/analytics';
import { isProductionAnalyticsHost } from '../../lib/analytics-host';

const FLAG = 'guide-install-loop';
const MEDIA_ROOT = '/guide-install-loops/v2';
const DESCRIPTIONS = {
  search: 'Search across your AI chats and jump to a matching message.',
  coding: 'Search saved Claude Code and Codex sessions together.',
  'google-ai-mode': 'Find saved Google AI Mode chats by searching their text.',
};

export default function GuideInstallLoop({ children, family, loop, placement, slug }) {
  const actionRef = useRef(null);
  const mediaRef = useRef(null);
  const videoRef = useRef(null);
  const exposed = useRef(false);
  const shown = useRef(false);
  const [variant, setVariant] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [loadMedia, setLoadMedia] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [mediaReady, setMediaReady] = useState(false);

  useEffect(() => {
    let unsubscribe;
    const subscribe = () => {
      const ph = window.posthog;
      if (typeof ph?.onFeatureFlags !== 'function') return;
      unsubscribe = ph.onFeatureFlags((_flags, _variants, response) => {
        if (response?.errorsLoading) return;
        const value = ph.getFeatureFlag(FLAG, { send_event: false });
        if (value === 'control' || value === 'loop') {
          setVariant(current => current ?? value);
        }
      });
    };
    if (window.posthog) subscribe();
    else window.addEventListener('posthog:ready', subscribe, { once: true });
    return () => {
      unsubscribe?.();
      window.removeEventListener('posthog:ready', subscribe);
    };
  }, []);

  useEffect(() => {
    if (!variant || !window.IntersectionObserver || !isProductionAnalyticsHost(location.hostname)) return;
    const title = actionRef.current.closest('.inline-install-cta').querySelector('.inline-install-cta__title');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || exposed.current) return;
      exposed.current = true;
      window.posthog?.capture('guide_install_cta_exposed', {
        [`$feature/${FLAG}`]: variant,
        variant, family, placement, slug,
      });
      observer.disconnect();
    });
    observer.observe(title);
    return () => observer.disconnect();
  }, [variant, family, placement, slug]);

  useEffect(() => {
    if (variant !== 'loop' || !window.IntersectionObserver) return;
    const media = mediaRef.current;
    const preferences = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(preferences.matches);
    syncPreference();
    preferences.addEventListener('change', syncPreference);

    const load = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLoadMedia(true);
      load.disconnect();
    }, { rootMargin: '160px 0px' });
    const visibility = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting && entry.intersectionRatio >= 0.5);
    }, { threshold: 0.5 });
    load.observe(media);
    visibility.observe(media);

    return () => {
      preferences.removeEventListener('change', syncPreference);
      load.disconnect();
      visibility.disconnect();
    };
  }, [variant]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const sync = () => {
      if (inView && !paused && !document.hidden) {
        video.autoplay = true;
        void video.play().catch(() => {});
      } else {
        video.autoplay = false;
        video.pause();
      }
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, [inView, loadMedia, paused, reducedMotion]);

  useEffect(() => {
    if (!inView || !mediaReady || shown.current) return;
    shown.current = true;
    trackEvent('install_loop_shown', {
      variant: 'loop', loop, family, placement, slug,
      media: reducedMotion ? 'poster' : 'video',
    });
  }, [inView, mediaReady, reducedMotion, loop, family, placement, slug]);

  const showLoop = variant === 'loop';
  const asset = MEDIA_ROOT + '/' + loop;
  return (
    <div ref={actionRef} className={`inline-install-cta__action${showLoop ? ' inline-install-cta__action--loop' : ''}`}>
      {children}
      {showLoop && (
        <div className="inline-install-cta__loop">
          <div ref={mediaRef} className="inline-install-cta__loop-frame">
            {loadMedia && (reducedMotion ? (
              // The poster is generated from the same video frames as the loop.
              <img src={asset + '.jpg'} alt={DESCRIPTIONS[loop]} width="640" height="360"
                onLoad={() => setMediaReady(true)} />
            ) : (
              <video ref={videoRef} aria-label={DESCRIPTIONS[loop]} width="640" height="360"
                poster={asset + '.jpg'} muted autoPlay={inView && !paused} loop playsInline
                preload="none" onPlaying={() => setMediaReady(true)}>
                <source src={asset + '.webm'} type="video/webm" />
                <source src={asset + '.mp4'} type="video/mp4" />
              </video>
            ))}
          </div>
          {loadMedia && !reducedMotion && (
            <button type="button" className="inline-install-cta__loop-toggle"
              data-paused={paused}
              aria-label={paused ? 'Play product preview' : 'Pause product preview'}
              onClick={() => setPaused(current => !current)} />
          )}
        </div>
      )}
    </div>
  );
}
