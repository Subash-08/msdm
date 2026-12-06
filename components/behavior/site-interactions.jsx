'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { company } from '../../content/company';

const previousHomeLinks = {
  '#studio': '/about/',
  '#services': '/services/',
  '#industries': '/case-study/',
  '#process': '/about/#process',
  '#contact': '/contact/',
  '#performance-marketing': '/services/social-media-marketing/',
  '#search-visibility': '/services/seo/',
  '#content-creation': '/services/social-media-management/',
  '#branding': '/services/personal-branding/',
  '#creative-social': '/services/social-media-management/',
  '#web-design': '/services/web-development/'
};

function mountInteractions() {
  const events = new AbortController();
  const { signal } = events;
  const observers = [];
  function listen(target, type, handler, options) {
    target.addEventListener(type, handler, { ...options, signal });
  }

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  const form = document.querySelector('#enquiry');
  const interest = document.querySelector('#interest');

  function followPreviousHomeLink() {
    if (location.pathname === '/' && Object.hasOwn(previousHomeLinks, location.hash)) {
      location.replace(previousHomeLinks[location.hash]);
    }
  }
  listen(window, 'hashchange', followPreviousHomeLink);
  followPreviousHomeLink();

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        if (!motion.matches && element.hasAttribute('data-motion-pending')) {
          element.classList.add('is-revealed');
        }
        element.removeAttribute('data-motion-pending');
        reveal.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -48px', threshold: 0 });
    observers.push(reveal);

    const targets = document.querySelectorAll(
      '[data-reveal], .reveal, .mp-intro, .mp-article > h2, .services details, .faq details, .quick-links a, .facts > div'
    );
    for (const element of targets) {
      // Do not hide already-visible content when the client hydrates.
      if (motion.matches || element.getBoundingClientRect().top < window.innerHeight) continue;
      const group = element.parentElement;
      if (group.matches('[data-stagger], .mp-grid, .sector-grid, .steps')) {
        const position = Array.from(group.children).indexOf(element);
        element.style.setProperty('--motion-delay', Math.min(position, 4) * 85 + 'ms');
      }
      element.setAttribute('data-motion-pending', '');
      reveal.observe(element);
    }
    listen(document, 'focusin', event => {
      for (let element = event.target; element; element = element.parentElement) {
        if (!element.hasAttribute('data-motion-pending')) continue;
        element.removeAttribute('data-motion-pending');
        reveal.unobserve(element);
      }
    });
  }

  let scrollFrame = 0;
  let stopGrowth = () => {};
  function paintProgress() {
    scrollFrame = 0;
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    const progress = maxScroll > 0 ? Math.max(0, Math.min(1, scrollY / maxScroll)) : 0;
    document.documentElement.style.setProperty('--reading-progress', String(progress));
  }
  function scheduleProgress() {
    if (!scrollFrame && !motion.matches) scrollFrame = requestAnimationFrame(paintProgress);
  }
  listen(window, 'scroll', scheduleProgress, { passive: true });
  listen(window, 'resize', scheduleProgress);
  listen(document, 'toggle', scheduleProgress, { capture: true });
  listen(motion, 'change', scheduleProgress);
  scheduleProgress();

  if (hero && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    listen(hero, 'pointermove', event => {
      if (motion.matches || event.pointerType !== 'mouse') return;
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty('--photo-x', ((event.clientX - bounds.left) / bounds.width - .5) * 17 + 'px');
      hero.style.setProperty('--photo-y', ((event.clientY - bounds.top) / bounds.height - .5) * 12 + 'px');
    });
    listen(hero, 'pointerleave', () => {
      hero.style.removeProperty('--photo-x');
      hero.style.removeProperty('--photo-y');
    });
  }


  if (form && interest) {
    const requestedService = new URLSearchParams(location.search).get('service');
    if (requestedService && [...interest.options].some(option => option.value === requestedService)) {
      interest.value = requestedService;
    }
    listen(form, 'submit', event => {
      event.preventDefault();
      const enquiry = new FormData(form);
      const serviceName = interest.selectedOptions[0].textContent;
      const subject = 'Free discovery call — ' + serviceName;
      const body = [
        'Hello MS Digital Media,',
        '',
        'I’d like to request a free discovery call.',
        '',
        'Name: ' + enquiry.get('name'),
        'Email: ' + enquiry.get('email'),
        'Interested in: ' + serviceName,
        '',
        enquiry.get('message')
      ].join('\n');
      location.href = 'mailto:' + company.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      document.querySelector('#form-note').textContent = 'Send the draft from your email app to complete your request. You can also reach us on WhatsApp.';
    });
  }

  const growth = document.querySelector('.growth-panel');
  if (growth) {
    const visual = growth.querySelector('.growth-visual');
    const features = growth.querySelector('.growth-features');
    const slides = [...growth.querySelectorAll('.growth-slide')];
    const indicators = [...growth.querySelectorAll('.growth-indicators button')];
    const controls = growth.querySelector('.growth-controls');
    const rotation = growth.querySelector('.growth-rotation');

    let activeSlide = 0;
    let rotationTimer;
    let focusFrame;
    stopGrowth = () => {
      clearTimeout(rotationTimer);
      cancelAnimationFrame(focusFrame);
    };
    let featuresVisible = !('IntersectionObserver' in window);
    let paused = motion.matches || !rotation;
    let pointerInside = false;

    function showGrowthSlide(index) {
      activeSlide = index;
      slides.forEach((slide, position) => { slide.hidden = position !== index; });
      indicators.forEach((button, position) => {
        button.setAttribute('aria-pressed', String(position === index));
      });
    }

    function scheduleGrowthRotation() {
      clearTimeout(rotationTimer);
      if (paused || pointerInside || features.contains(document.activeElement) || !featuresVisible || document.hidden) return;
      rotationTimer = setTimeout(() => {
        showGrowthSlide((activeSlide + 1) % slides.length);
        scheduleGrowthRotation();
      }, 3500);
    }

    function setGrowthPaused(value) {
      paused = value;
      rotation.setAttribute('aria-label', paused ? 'Play service highlights' : 'Pause service highlights');
      rotation.textContent = paused ? '▶' : 'Ⅱ';
      scheduleGrowthRotation();
    }

    indicators.forEach((button, index) => {
      listen(button, 'click', () => {
        showGrowthSlide(index);
        setGrowthPaused(true);
      });
    });
    if (rotation) listen(rotation, 'click', () => setGrowthPaused(!paused));
    listen(features, 'pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      pointerInside = true;
      scheduleGrowthRotation();
    });
    listen(features, 'pointerleave', () => {
      pointerInside = false;
      scheduleGrowthRotation();
    });
    listen(features, 'focusin', scheduleGrowthRotation);
    listen(features, 'focusout', () => { focusFrame = requestAnimationFrame(scheduleGrowthRotation); });
    listen(motion, 'change', event => {
      if (rotation && event.matches) setGrowthPaused(true);
    });
    listen(document, 'visibilitychange', scheduleGrowthRotation);

    if ('IntersectionObserver' in window) {
      const growthObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.target === visual && entry.isIntersecting) {
            visual.classList.add('growth-visible');
            growthObserver.unobserve(visual);
          }
          if (entry.target === features) {
            featuresVisible = entry.isIntersecting;
            scheduleGrowthRotation();
          }
        });
      }, { threshold: .16 });
      observers.push(growthObserver);
      growthObserver.observe(visual);
      growthObserver.observe(features);
    }

    if (controls && rotation) {
      controls.hidden = false;
      setGrowthPaused(paused);
    }
  }

  return () => {
    events.abort();
    observers.forEach(observer => observer.disconnect());
    document.querySelectorAll('[data-motion-pending]').forEach(element => element.removeAttribute('data-motion-pending'));
    cancelAnimationFrame(scrollFrame);
    stopGrowth();
  };
}

export default function SiteInteractions() {
  const pathname = usePathname();
  useEffect(mountInteractions, [pathname]);
  return null;
}
