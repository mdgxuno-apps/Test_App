
import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import WorkoutPlayer from './pages/WorkoutPlayer';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { Languages } from 'lucide-react';

const Main: React.FC = () => {
  const [activeWorkoutId, setActiveWorkoutId] = useState<string | null>(null);
  const { language, setLanguage, program } = useLanguage();

  const startWorkout = (sessionId: string) => {
    setActiveWorkoutId(sessionId);
  };

  const exitWorkout = () => {
    setActiveWorkoutId(null);
  };

  // Find the active workout object from the ID (using the localized program from context)
  const activeWorkoutSession = activeWorkoutId 
    ? program.schedule.find(day => day.workoutSessionId === activeWorkoutId)?.workoutSession 
    : null;

  return (
    <div className="antialiased text-slate-100 selection:bg-gym-primary selection:text-black min-h-screen bg-gym-bg relative">
      
      {/* Floating Language Switcher */}
      <div className="fixed top-4 right-4 z-50">
        <button 
          onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
          className="bg-gym-card/80 backdrop-blur border border-gym-primary/30 p-2 rounded-full text-white shadow-lg flex items-center gap-2 px-4 hover:bg-gym-card transition"
        >
           <Languages size={18} className="text-gym-primary" />
           <span className="font-bold text-sm uppercase">{language}</span>
        </button>
      </div>

      {activeWorkoutSession ? (
        <WorkoutPlayer 
            workout={activeWorkoutSession} 
            onExit={exitWorkout} 
        />
      ) : (
        <Dashboard 
            program={program} 
            onStartWorkout={startWorkout} 
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Main />
    </LanguageProvider>
  );
};

export default App;
