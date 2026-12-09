import { useEffect, useState } from 'react';
import { buildCalendar } from './calendar';
import { profile } from './data';
import { EducationAndInterests, Masthead, Work } from './components/Sections';
import { ProjectCalendar } from './components/ProjectCalendar';

/** Rebuild the calendar after midnight so "today" stays right on a long-open tab. */
function useCalendar() {
  const [view, setView] = useState(() => buildCalendar());
  useEffect(() => {
    const next = new Date();
    next.setHours(24, 0, 5, 0);
    const timer = window.setTimeout(() => setView(buildCalendar()), next.getTime() - Date.now());
    return () => window.clearTimeout(timer);
  }, [view]);
  return view;
}

export default function App() {
  const view = useCalendar();
  return (
    <div className="paper">
      <main className="page">
        <Masthead year={view.year} />
        <Work />
        <ProjectCalendar view={view} />
        <EducationAndInterests />
        <footer className="footer">
          <span>© {view.year} {profile.name.toUpperCase()}</span>
          <span>完 — END OF ENTRY</span>
        </footer>
      </main>
    </div>
  );
}
