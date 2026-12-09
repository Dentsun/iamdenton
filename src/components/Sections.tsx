import type { ReactNode } from 'react';
import { education, interests, profile, work, type Role, type Stage } from '../data';
import { Icon } from './Icons';

export function SectionHeader({ cn, en, children }: { cn: string; en: string; children?: ReactNode }) {
  return (
    <div className="section-header">
      <h2 className="section-label">
        <span lang="zh-Hans" className="section-cn">{cn}</span>
        <span className="section-en">{en}</span>
      </h2>
      <span className="section-rule" aria-hidden="true" />
      {children}
    </div>
  );
}

function Tile({ char, color, label, className }: { char: string; color: string; label: string; className: string }) {
  return (
    <div role="img" aria-label={label} className={`tile ${className}`}>
      <div className="tile-face">
        <span lang="zh-Hant" style={{ color }}>{char}</span>
      </div>
    </div>
  );
}

export function Masthead({ year }: { year: number }) {
  return (
    <header className="masthead">
      <div className="masthead-bar">
        <span>NOTEBOOK · {year}</span>
        <span>手账 — {profile.location}</span>
      </div>
      <div className="masthead-text">
        <SectionHeader cn="简介" en="ABOUT" />
        <h1>{profile.name}</h1>
      </div>
      <div className="masthead-main">
        <p className="blurb">{profile.blurb}</p>
        <div className="tiles">
          <Tile char="中" color="#C0392B" label="Red dragon mahjong tile" className="tile-red" />
          <Tile char="發" color="#1E7A46" label="Green dragon mahjong tile" className="tile-green" />
        </div>
        <nav aria-label="Contact" className="contact">
          <span className="contact-label">
            <span lang="zh-Hans" className="contact-cn">联系</span>
            <span className="contact-en">CONTACT</span>
          </span>
          {profile.links.map((l) => (
            <a key={l.href} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function StageBlock({ stage, small }: { stage: Stage; small: boolean }) {
  return (
    <div className={`stage${stage.current ? ' stage-current' : ''}`}>
      <span className="stage-dot" aria-hidden="true" />
      {stage.marker && <span className="stage-marker">{stage.marker}</span>}
      <span className="stage-dates">{stage.dates}</span>
      <span className={`stage-role${small ? ' small' : ''}`}>{stage.role}</span>
      <p className={`stage-desc${small ? ' small' : ''}`}>{stage.description}</p>
    </div>
  );
}

function RoleCard({ role }: { role: Role }) {
  return (
    <article className={`role${role.wide ? ' role-wide' : ''}`}>
      <h3 className="role-company">{role.company}</h3>
      <span className="role-subtitle">{role.subtitle}</span>
      <div className="role-track" style={{ gridTemplateColumns: `repeat(${role.stages.length}, minmax(0, 1fr))` }}>
        {role.stages.map((s) => (
          <StageBlock key={s.dates} stage={s} small={!role.wide} />
        ))}
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section className="section">
      <SectionHeader cn="工作" en="WORK" />
      <div className="roles">
        {work.map((r) => (
          <RoleCard key={r.company} role={r} />
        ))}
      </div>
    </section>
  );
}

export function EducationAndInterests() {
  return (
    <div className="bottom-grid">
      <section className="section">
        <SectionHeader cn="教育" en="EDUCATION" />
        <div className="education">
          <div>
            <h3 className="role-company">{education.school}</h3>
            <span className="degree">{education.degree}</span>
            <p className="education-details">{education.details}</p>
          </div>
          <div className="grad-stamp" aria-hidden="true">
            <span>{education.stamp[0]}</span>
            <span>{education.stamp[1]}</span>
          </div>
        </div>
      </section>
      <section className="section">
        <SectionHeader cn="爱好" en="INTERESTS" />
        <ul className="interests">
          {interests.map((i) => (
            <li key={i.en}>
              <Icon name={i.icon} size={28} />
              <span lang="zh-Hans" className="interest-cn">{i.cn}</span>
              <span className="interest-en">{i.en}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
