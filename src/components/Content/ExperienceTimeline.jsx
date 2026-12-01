import React, { useEffect, useRef } from 'react';
import { FiArrowRight } from 'react-icons/fi';

/* The work-experience timeline.

   As you scroll, a line "draws" itself down the page and each dot lights up when the line reaches it,
   while the entries slide in. Everything is driven by two cheap things: one passive scroll listener
   (throttled with requestAnimationFrame) and one IntersectionObserver.

   The server-rendered HTML shows every entry in full. The animation classes are only added after the
   page loads in the browser, so nothing is ever hidden from search engines or when JavaScript is off.
   With "reduce motion" turned on, the whole timeline is simply shown, already filled. */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const ExperienceTimeline = ({ items }) => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const entries = Array.from(root.querySelectorAll('.timeline-entry'));
    const dots = entries.map((entry) => entry.querySelector('.timeline-dot'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dotCenters = [];
    let frame = 0;

    // Where each dot sits, measured from the top of the timeline.
    const measure = () => {
      const top = root.getBoundingClientRect().top;
      dotCenters = dots.map((dot) => {
        const rect = dot.getBoundingClientRect();
        return rect.top - top + rect.height / 2;
      });
      const start = dotCenters[0] ?? 0;
      const length = (dotCenters[dotCenters.length - 1] ?? 0) - start;
      root.style.setProperty('--tl-start', `${start}px`);
      root.style.setProperty('--tl-len', `${length}px`);
      return { start, length };
    };

    // Fill the line down to a reading position a little below the middle of the screen.
    const update = () => {
      frame = 0;
      const { start, length } = measure();
      const reading = window.innerHeight * 0.55 - root.getBoundingClientRect().top;
      root.style.setProperty('--tl-fill', `${clamp(reading - start, 0, length)}px`);
      entries.forEach((entry, i) => entry.classList.toggle('is-active', dotCenters[i] <= reading));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    if (reduceMotion) {
      const { length } = measure();
      root.style.setProperty('--tl-fill', `${length}px`);
      entries.forEach((entry) => entry.classList.add('is-active', 'is-visible'));
      root.classList.add('tl-ready', 'tl-static');
      window.addEventListener('resize', schedule);
      return () => {
        window.removeEventListener('resize', schedule);
        cancelAnimationFrame(frame);
      };
    }

    root.classList.add('tl-ready');

    const observer = new IntersectionObserver(
      (list) => {
        list.forEach((item) => {
          if (item.isIntersecting) {
            item.target.classList.add('is-visible');
            observer.unobserve(item.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    entries.forEach((entry) => observer.observe(entry));

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    resizeObserver?.observe(root);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      resizeObserver?.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      root.classList.remove('tl-ready', 'tl-static');
    };
  }, []);

  return (
    <div className="timeline" ref={rootRef}>
      <div className="timeline-track" aria-hidden="true">
        <div className="timeline-fill" />
      </div>
      {items.map((exp) => (
        <article key={exp.id} className="timeline-entry">
          <div className="timeline-indicator">
            <div className="timeline-dot" />
          </div>
          <div className="timeline-content">
            <div className="timeline-header">
              <div>
                <h2 className="timeline-role">{exp.role}</h2>
                <p className="timeline-company">{exp.company} · {exp.location}</p>
              </div>
              <div className="timeline-meta">
                <span className="timeline-period">{exp.period}</span>
                <span className={`timeline-type ${exp.type === 'Internship' ? 'internship' : 'fulltime'}`}>
                  {exp.type}
                </span>
              </div>
            </div>
            <p className="timeline-desc">{exp.desc}</p>
            <ul className="timeline-highlights">
              {exp.highlights.map((h, i) => (
                <li key={i} className="timeline-highlight" style={{ '--i': i }}>
                  <FiArrowRight size={12} className="highlight-arrow" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
};
