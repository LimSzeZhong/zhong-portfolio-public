import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

export function initPortfolioMotion(): void {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const pipelines = document.querySelectorAll<SVGElement>('[data-gsap-pipeline]');
    pipelines.forEach((svg) => {
      const paths = svg.querySelectorAll<SVGGeometryElement>('[data-draw-path]');
      const nodes = svg.querySelectorAll<SVGGElement>('[data-pipeline-node]');

      if (paths.length > 0) {
        gsap.fromTo(
          paths,
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: 0.9,
            stagger: 0.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: svg,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (nodes.length > 0) {
        gsap.fromTo(
          nodes,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: svg,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    });
  });
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolioMotion);
  } else {
    initPortfolioMotion();
  }
}
