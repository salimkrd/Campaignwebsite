import { useEffect, useRef } from 'react';

/** Observe marked content once, including cards mounted by filters. */
export function useScrollReveals() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      root.querySelectorAll('[data-reveal]').forEach((el) => el.setAttribute('data-revealed', ''));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-revealed', '');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -36px 0px' }
    );

    const selector = '[data-reveal]:not([data-revealed])';
    function visit(node: Node, action: (element: Element) => void) {
      if (!(node instanceof Element)) return;
      if (node.matches(selector)) action(node);
      node.querySelectorAll(selector).forEach(action);
    }

    const observe = (element: Element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        element.setAttribute('data-revealed', '');
      } else {
        observer.observe(element);
      }
    };
    const unobserve = (element: Element) => observer.unobserve(element);

    visit(root, observe);

    const changes = new MutationObserver((records) => {
      for (const record of records) {
        record.removedNodes.forEach((node) => visit(node, unobserve));
        record.addedNodes.forEach((node) => visit(node, observe));
      }
    });
    changes.observe(root, { childList: true, subtree: true });

    return () => {
      changes.disconnect();
      observer.disconnect();
    };
  }, []);

  return rootRef;
}
