'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const initialOrbit = '0deg 80deg 105%';

export default function MascotViewer() {
  const stageRef = useRef(null);
  const viewerRef = useRef(null);
  const pointerFrame = useRef(null);
  const pointerOrbit = useRef(initialOrbit);
  const [active, setActive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let requested = false;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    const updateVisibility = () => setDocumentVisible(!document.hidden);
    updatePreference();
    updateVisibility();
    preference.addEventListener('change', updatePreference);
    document.addEventListener('visibilitychange', updateVisibility);

    function activate() {
      if (requested) return;
      requested = true;
      import('@google/model-viewer').then(() => {
        if (!cancelled) setActive(true);
      }).catch(() => {
        if (!cancelled) setFailed(true);
      });
    }

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) activate();
    }, { rootMargin: '120px' });
    observer.observe(stageRef.current);

    return () => {
      cancelled = true;
      if (pointerFrame.current !== null) cancelAnimationFrame(pointerFrame.current);
      observer.disconnect();
      preference.removeEventListener('change', updatePreference);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const viewer = viewerRef.current;
    const handleLoad = () => setLoaded(true);
    const handleError = () => setFailed(true);
    viewer.addEventListener('load', handleLoad);
    viewer.addEventListener('error', handleError);
    if (viewer.loaded) handleLoad();
    return () => {
      viewer.removeEventListener('load', handleLoad);
      viewer.removeEventListener('error', handleError);
    };
  }, [active]);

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

  const moving = loaded && !failed && inView && documentVisible && !reducedMotion;


  function trackPointer(event) {
    if (!loaded || failed || reducedMotion || event.pointerType === 'touch') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const bounds = stageRef.current.closest('[data-mascot-section]').getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    pointerOrbit.current = `${x * 18}deg ${80 + y * 7}deg 105%`;
    if (pointerFrame.current !== null) return;
    pointerFrame.current = requestAnimationFrame(() => {
      pointerFrame.current = null;
      if (viewerRef.current) viewerRef.current.setAttribute('camera-orbit', pointerOrbit.current);
    });
  }

  function restPointer() {
    if (pointerFrame.current !== null) {
      cancelAnimationFrame(pointerFrame.current);
      pointerFrame.current = null;
    }
    if (loaded && !failed && !reducedMotion) resetView();
  }

  function resetView() {
    const viewer = viewerRef.current;
    viewer.setAttribute('camera-orbit', initialOrbit);
    viewer.resetTurntableRotation();
    if (reducedMotion) viewer.jumpCameraToGoal();
  }

  return <div className="mascot-interactive">
    <div className="mascot-stage" ref={stageRef} data-moving={moving} data-loaded={loaded && !failed}>
      <div className="mascot-halo" aria-hidden="true" />
      <img className="mascot-fallback" src="/favicon.png" alt="MS Digital Media logo" width="64" height="64" />
      {active && !failed && <div className="mascot-float">
        <model-viewer ref={viewerRef} src="/models/msdm-mascot.glb" alt="MS Digital Media red and ivory logo character with a smiling face, arms and shoes. Drag or use arrow keys to rotate."
          camera-controls="" disable-zoom="" disable-pan="" disable-tap="" touch-action="pan-y"
          camera-orbit={initialOrbit} min-camera-orbit="-20deg 65deg 105%" max-camera-orbit="20deg 95deg 105%"
          interaction-prompt="none"
          environment-image="neutral" exposure="1.1" shadow-intensity="0.8" shadow-softness="1"
          loading="eager" reveal="auto" />
      </div>}
    </div>
    <div className="mascot-controls">
      <p>Strategy. Creative. Growth.</p>
      <div>
        <Link href="/services/">Explore our services <span aria-hidden="true">↗</span></Link>
        <Link href="/contact/">Book a Free Discovery Call <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
    <noscript><p>The MS Digital Media brand mark is shown above. Enable JavaScript to explore the 3D brand mark.</p></noscript>
  </div>;
}
