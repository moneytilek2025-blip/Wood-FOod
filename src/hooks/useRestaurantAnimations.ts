import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useRestaurantAnimations(containerRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Hero entrance timeline
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.hero-dish-entrance', {
          scale: 1.09,
          opacity: 0.45,
          duration: 1.25,
          ease: 'power2.out',
        })
        .from(
          '.hero-fade-in',
          { y: 18, opacity: 0, duration: 0.7 },
          0.12,
        )
        .from(
          '.hero-word',
          { y: '110%', opacity: 0, duration: 0.85, stagger: 0.14 },
          0.22,
        )
        .from(
          '.hero-fade-delay-1',
          { y: 20, opacity: 0, duration: 0.75 },
          0.46,
        )
        .from(
          '.hero-fade-delay-2',
          { y: 16, opacity: 0, duration: 0.7 },
          0.58,
        )
        .from(
          '.hero-fade-delay-3',
          { y: 14, opacity: 0, duration: 0.65 },
          0.7,
        );

      // Subtle hero parallax while scrolling down
      gsap.to('.hero-parallax-bg', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      // Scroll-linked parallax for interior hearth photo
      gsap.utils.toArray<HTMLElement>('.parallax-media').forEach((media) => {
        gsap.fromTo(
          media,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: media.parentElement || media,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
      });

      // Cinematic zoom section scrub
      gsap.utils.toArray<HTMLElement>('.cinematic-zoom').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.02, yPercent: -4 },
          {
            scale: 1.13,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
      });

      // Gentle directional reveals (never hiding above-the-fold permanently)
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.reveal-left').forEach((el) => {
        gsap.from(el, {
          x: -28,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.reveal-right').forEach((el) => {
        gsap.from(el, {
          x: 28,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });

      // Specialties stagger
      const staggerItems = gsap.utils.toArray<HTMLElement>('.stagger-item');
      if (staggerItems.length > 0) {
        gsap.from(staggerItems, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: staggerItems[0].parentElement || staggerItems[0],
            start: 'top 90%',
            once: true,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef]);
}
