import { lazy, Suspense, useState } from 'react';
import LandingPage from './pages/LandingPage';
import WorkspacePage from './pages/WorkspacePage';

const LearningPage = lazy(() => import('./pages/LearningPage'));

export default function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'workspace'
  const [start, setStart] = useState(null); // { lang, prompt } لە لاپەڕەی سەرەکییەوە
  const [session, setSession] = useState(0);

  const openWorkspace = (config) => {
    setStart(config ?? null);
    setSession((n) => n + 1);
    setView('workspace');
  };

  const begin = (config) => {
    openWorkspace(config);
  };

  return (
    <>
      {view === 'landing' && (
        <LandingPage onStart={begin} onLearn={() => setView('learn')} />
      )}
      {view === 'learn' && (
        <Suspense fallback={<main className="min-h-screen bg-bg p-8 text-center text-muted">فێرگەکە ئامادە دەکرێت...</main>}>
          <LearningPage onBack={() => setView('landing')} />
        </Suspense>
      )}
      {view === 'workspace' && (
        <WorkspacePage key={session} start={start} onBack={() => setView('landing')} />
      )}
    </>
  );
}
