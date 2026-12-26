import { useEffect, useState } from 'react';

export function useScrollReveal() {
  // null = everything visible. That is what gets prerendered, so content never depends on JS;
  // after hydration only elements still below the fold are hidden, ready to be revealed.
  const [revealedIds, setRevealedIds] = useState(null);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal-id]'));
    const idOf = (el) => el.getAttribute('data-reveal-id');
    setRevealedIds(
      new Set(els.filter((el) => el.getBoundingClientRect().top < window.innerHeight).map(idOf))
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealedIds((prev) => new Set(prev).add(idOf(entry.target)));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const isRevealed = (id) => !revealedIds || revealedIds.has(id);

  const reveal = (id, delay = 0) => ({
    opacity: isRevealed(id) ? 1 : 0,
    transform: isRevealed(id) ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity .8s cubic-bezier(.16,1,.3,1) ${delay}s, transform .8s cubic-bezier(.16,1,.3,1) ${delay}s`,
  });

  return { isRevealed, reveal };
}
