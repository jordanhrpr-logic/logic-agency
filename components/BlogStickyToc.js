'use client';

import { useEffect, useRef, useState } from 'react';

export default function BlogStickyToc({ sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id || '');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!sections?.length) return;
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-140px 0px -70% 0px', threshold: 0 }
    );
    targets.forEach((t) => observer.observe(t));

    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      setProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [sections]);

  if (!sections?.length) return null;

  return (
    <>
      <div className="guide-progress" aria-hidden="true">
        <div className="guide-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <aside className="guide-sticky-toc" aria-label="Article sections">
        <div className="gst-label">On this page</div>
        <ul className="gst-list">
          {sections.map((s) => (
            <li key={s.id} className={activeId === s.id ? 'gst-active' : ''}>
              <a href={`#${s.id}`}>{s.label}</a>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
