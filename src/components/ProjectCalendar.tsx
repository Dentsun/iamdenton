import { useEffect, useState } from 'react';
import { calendarLayout, projects, stamps, type Project, type Stamp } from '../data';
import type { CalendarView } from '../calendar';
import { Icon } from './Icons';
import { SectionHeader } from './Sections';

const asset = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;
const media = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

/** True when the visitor asked their system for less motion. */
function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => window.matchMedia?.(query).matches ?? false);
  useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return;
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}
const WEEKDAYS: [string, string][] = [
  ['周一', 'MON'], ['周二', 'TUE'], ['周三', 'WED'], ['周四', 'THU'], ['周五', 'FRI'], ['周六', 'SAT'], ['周日', 'SUN'],
];

function ProjectCard({ project, row, col }: { project: Project; row: number; col: number }) {
  const reducedMotion = useReducedMotion();
  return (
    <article className="pinned project" lang="en" style={{ gridColumn: `${col} / span 2`, gridRow: row + 1 }}>
      <span className="tape" aria-hidden="true" />
      {project.video ? (
        <video
          className="project-image"
          src={media(project.video.src)}
          poster={media(project.video.poster)}
          aria-label={project.video.label}
          // React sets `muted` as a property only; mobile Safari needs it set
          // before playback for autoplay to be allowed.
          ref={(el) => {
            if (el) el.defaultMuted = el.muted = true;
          }}
          muted
          loop
          playsInline
          autoPlay={!reducedMotion}
          controls={reducedMotion}
          preload={reducedMotion ? 'none' : 'auto'}
        />
      ) : project.image ? (
        <img className="project-image" src={asset(project.image)} alt={project.imageAlt ?? project.title} loading="lazy" />
      ) : (
        <div className="project-image project-image-empty" aria-hidden="true">
          <span>{project.title}</span>
        </div>
      )}
      <h3 className="project-title">
        {project.url ? (
          <a href={project.url} target="_blank" rel="noreferrer">{project.title} ↗</a>
        ) : (
          project.title
        )}
      </h3>
      <p className="project-desc">
        <strong>{project.summary}</strong> {project.detail}
      </p>
      <span className="project-stack">{project.stack.join(' · ')}</span>
    </article>
  );
}

function PostageStamp({ stamp, row, col, postmark, alt }: { stamp: Stamp; row: number; col: number; postmark: string; alt: boolean }) {
  return (
    <div className={`pinned stamp-slot${alt ? ' alt' : ''}`} style={{ gridColumn: col, gridRow: row + 1 }}>
      <div className="stamp-wrap" style={{ transform: `rotate(${stamp.tilt}deg)` }}>
        <div
          className="ink"
          aria-hidden="true"
          style={{
            transform: `rotate(${stamp.tilt * -3}deg)`,
            ...(stamp.inkAt && { top: stamp.inkAt.top, left: stamp.inkAt.left, right: 'auto' }),
          }}
        >
          <Icon name={stamp.ink} size={26} strokeWidth={1.8} />
        </div>
        <div className="stamp">
          <div className="stamp-inner">
            {stamp.photo ? (
              <img className="stamp-photo" src={asset(stamp.photo)} alt={stamp.photoAlt ?? stamp.en.toLowerCase()} loading="lazy" />
            ) : (
              <div className="stamp-photo stamp-photo-empty" aria-hidden="true">
                <Icon name={stamp.ink} size={40} strokeWidth={1.2} />
              </div>
            )}
            <div className="stamp-caption">
              <span lang={/[一-鿿]/.test(stamp.cn) ? 'zh-Hans' : 'en'} className="stamp-cn">{stamp.cn}</span>
              <span className="stamp-en">{stamp.value ? `${stamp.en} · ${stamp.value}` : stamp.en}</span>
            </div>
          </div>
          {stamp.postmark && (
            <div className="postmark" aria-hidden="true">
              <span>VANCOUVER</span>
              <span className="postmark-date">{postmark}</span>
              <span>BC</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectCalendar({ view }: { view: CalendarView }) {
  return (
    <section className="section projects" aria-label="Projects">
      <SectionHeader cn="项目" en="PROJECTS">
        <span className="month">
          {view.monthCn} <span className="month-en">{view.monthEn} {view.year}</span>
        </span>
      </SectionHeader>
      <div className="calendar">
        {WEEKDAYS.map(([cn, en], i) => (
          <div key={en} className={`dow col-${i + 1}`} style={{ gridColumn: i + 1, gridRow: 1 }}>
            {cn} <span>{en}</span>
          </div>
        ))}
        {view.days.map((d) => (
          <div key={`${d.row}-${d.col}`} className={`day col-${d.col}`} style={{ gridColumn: d.col, gridRow: d.row + 1 }}>
            <span className={d.isToday ? 'today' : undefined}>{d.label}</span>
          </div>
        ))}
        {calendarLayout.map((p, i) =>
          p.kind === 'project' ? (
            <ProjectCard key={`p${p.index}`} project={projects[p.index]} row={p.row} col={p.col} />
          ) : (
            <PostageStamp
              key={p.key}
              stamp={stamps[p.key]}
              row={p.row}
              col={p.col}
              postmark={view.postmark}
              alt={calendarLayout.slice(0, i).filter((q) => q.kind === 'stamp').length % 2 === 1}
            />
          ),
        )}
      </div>
    </section>
  );
}
