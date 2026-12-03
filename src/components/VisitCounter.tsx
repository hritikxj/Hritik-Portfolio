'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './VisitCounter.module.css';

/** A small mechanical counter: the digits roll up to the total when it comes on screen. */
export default function VisitCounter({ total }: { total: number }) {
  const [shown, setShown] = useState(false);
  const counter = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!counter.current) return;
    const seen = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setShown(true); seen.disconnect(); } }, { threshold: 1 });
    seen.observe(counter.current);
    return () => seen.disconnect();
  }, []);

  const text = total.toLocaleString('en-IN');
  return (
    <p ref={counter} className={styles.counter}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={styles.digits}>
        {[...text].map((character, i) => /\d/.test(character) ? (
          <span key={text.length - i} className={styles.digit}>
            <span className={styles.reel} style={{ transform: `translateY(${shown ? -Number(character) * 10 : 0}%)`, transitionDelay: `${i * 110}ms` }}>
              {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
            </span>
          </span>
        ) : <span key={text.length - i} className={styles.comma}>{character}</span>)}
      </span>
      <span className={styles.label}>{total === 1 ? 'visit' : 'visits'}. Yours is next.</span>
    </p>
  );
}
