import { useEffect, useState } from 'react';

/**
 * Observes page sections to report the currently active navigation ID
 * so the floating pill navbar can smoothly highlight the matching link.
 */
export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'about');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopCheck = () => {
      if (window.scrollY < 220) {
        setActiveId('top');
      }
    };

    window.addEventListener('scroll', handleTopCheck, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopCheck);
    };
  }, [sectionIds]);

  return activeId;
}
