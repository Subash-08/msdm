'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const initialOrbit = '0deg 85deg 111%';

export default function MascotViewer() {
  const stageRef = useRef(null);
  const viewerRef = useRef(null);
  const pointerFrame = useRef(null);
  const pointerOrbit = useRef(initialOrbit);
  const manuallyRotated = useRef(false);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [viewerRevision, setViewerRevision] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let requested = false;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener('change', updatePreference);

    function activate() {
      if (requested) return;
      requested = true;
      import('@google/model-viewer').then(() => {
        if (!cancelled) setActive(true);
      }).catch(() => {
        if (!cancelled) setFailed(true);
      });
    }

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          activate();
        }
      }, { rootMargin: '180px' })
      : null;
    if (observer) observer.observe(stageRef.current);
    else activate();

    return () => {
      cancelled = true;
      if (pointerFrame.current !== null) cancelAnimationFrame(pointerFrame.current);
      observer?.disconnect();
      preference.removeEventListener('change', updatePreference);
    };
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!active || !viewer) return;
    const handleLoad = () => setLoaded(true);
    const handleError = () => setFailed(true);
    const handleCameraChange = event => {
      if (event.detail.source === 'user-interaction') manuallyRotated.current = true;
    };
    viewer.addEventListener('load', handleLoad);
    viewer.addEventListener('error', handleError);
    viewer.addEventListener('camera-change', handleCameraChange);
    if (viewer.loaded) handleLoad();
    return () => {
      viewer.removeEventListener('load', handleLoad);
      viewer.removeEventListener('error', handleError);
      viewer.removeEventListener('camera-change', handleCameraChange);
    };
  }, [active, viewerRevision]);

  useEffect(() => {
    const area = stageRef.current.closest('[data-mascot-section]');
    area.addEventListener('pointermove', trackPointer);
    area.addEventListener('pointerleave', restPointer);
    return () => {
      area.removeEventListener('pointermove', trackPointer);
      area.removeEventListener('pointerleave', restPointer);
      if (pointerFrame.current !== null) {
        cancelAnimationFrame(pointerFrame.current);
        pointerFrame.current = null;
      }
    };
  }, [loaded, failed, reducedMotion]);

  function trackPointer(event) {
    if (!loaded || failed || reducedMotion || manuallyRotated.current || event.pointerType === 'touch') return;
    if (stageRef.current.contains(event.target)) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const bounds = stageRef.current.closest('[data-mascot-section]').getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    pointerOrbit.current = `${x * 10}deg ${85 + y * 4}deg 111%`;
    if (pointerFrame.current !== null) return;
    pointerFrame.current = requestAnimationFrame(() => {
      pointerFrame.current = null;
      if (!manuallyRotated.current) viewerRef.current?.setAttribute('camera-orbit', pointerOrbit.current);
    });
  }

  function restPointer() {
    if (pointerFrame.current !== null) {
      cancelAnimationFrame(pointerFrame.current);
      pointerFrame.current = null;
    }
    if (loaded && !failed && !reducedMotion && !manuallyRotated.current) {
      viewerRef.current?.setAttribute('camera-orbit', initialOrbit);
    }
  }

  function resetView() {
    if (!loaded || failed) return;
    if (pointerFrame.current !== null) {
      cancelAnimationFrame(pointerFrame.current);
      pointerFrame.current = null;
    }
    manuallyRotated.current = false;
    setLoaded(false);
    setViewerRevision(revision => revision + 1);
  }

  return <div className="mascot-interactive">
    <div className="mascot-stage" ref={stageRef} data-loaded={loaded && !failed}>
      <div className="mascot-halo" aria-hidden="true" />
      <img className="mascot-fallback" src="/models/msdm-mascot-poster.webp" alt="MS Digital Media’s red and ivory mascot pointing upwards" width="600" height="540" loading="lazy" decoding="async" />
      {active && !failed && <div className="mascot-float">
        <model-viewer key={viewerRevision} ref={viewerRef} src="/models/msdm-mascot.glb" alt="MS Digital Media red and ivory logo character with a smiling face, arms and shoes. Drag or use arrow keys to rotate."
          camera-controls="" disable-zoom="" disable-pan="" disable-tap="" touch-action="pan-y"
          camera-orbit={initialOrbit} min-camera-orbit="-20deg 74deg 111%" max-camera-orbit="20deg 96deg 111%"
          interaction-prompt="none"
          environment-image="neutral" exposure="0.93" shadow-intensity="0.56" shadow-softness="1"
          loading="eager" reveal="auto" />
      </div>}
    </div>
    <div className="mascot-controls">

      <div>
        <Link href="/services/">Explore our services <span aria-hidden="true">↗</span></Link>
        <Link href="/contact/">Book a Free Discovery Call <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  </div>;
}
