
import React from 'react';
import { Calendar, ChevronRight, Dumbbell, Zap } from 'lucide-react';
import { Program, ProgramDay } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface DashboardProps {
  program: Program;
  onStartWorkout: (sessionId: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ program, onStartWorkout }) => {
  const { t } = useLanguage();
  const todayIndex = new Date().getDay() || 7; // Normalize Sunday=0 to 7

  const renderDayCard = (day: ProgramDay) => {
    const isToday = day.dayOfWeek === todayIndex;
    const isRest = day.isRestDay;

    return (
      <div 
        key={day.dayOfWeek}
        onClick={() => !isRest && day.workoutSessionId && onStartWorkout(day.workoutSessionId)}
        className={`relative overflow-hidden rounded-2xl p-5 mb-4 border transition-all duration-300 ${
          isToday 
            ? 'border-gym-primary bg-gradient-to-br from-slate-800 to-slate-900 shadow-lg shadow-gym-primary/10' 
            : 'border-slate-800 bg-gym-card hover:border-slate-700'
        } ${isRest ? 'opacity-70 grayscale' : 'cursor-pointer active:scale-[0.98]'}`}
      >
        <div className="flex justify-between items-start mb-2">
            <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md ${isToday ? 'bg-gym-primary text-black' : 'bg-slate-700 text-slate-300'}`}>
                {day.label}
            </span>
            {isToday && <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gym-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-gym-accent"></span>
            </span>}
        </div>

        <h3 className="text-xl font-bold text-white mb-1">
            {isRest ? t('active_recovery') : day.workoutSession?.name}
        </h3>
        
        <p className="text-sm text-slate-400 mb-4 line-clamp-2">
            {isRest ? t('rest_day_desc') : day.workoutSession?.description}
        </p>

        {!isRest && (
            <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3 text-gym-muted">
                    <span className="flex items-center gap-1">
                        <Dumbbell size={14} /> {day.workoutSession?.exercises.length} {t('exercises_count')}
                    </span>
                    <span className="flex items-center gap-1">
                        <Zap size={14} /> {day.workoutSession?.durationMinutes} {t('min')}
                    </span>
                </div>
                <div className="bg-slate-800 p-2 rounded-full text-gym-primary">
                    <ChevronRight size={16} />
                </div>
            </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gym-bg pb-20">
      {/* Header */}
      <div className="bg-gym-card pt-12 pb-6 px-6 rounded-b-3xl border-b border-slate-800 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
            <div className='pr-12'> {/* Padding right to avoid overlap with lang switcher */}
                <p className="text-gym-primary font-bold text-sm uppercase tracking-wide mb-1">{t('current_program')}</p>
                <h1 className="text-3xl font-black text-white">{program.name}</h1>
            </div>
            <div className="h-12 w-12 shrink-0 rounded-full bg-slate-700 border-2 border-slate-600 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
        </div>
        <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Calendar size={16} />
            <span>{t('coach')}: <span className="text-white font-semibold">{program.coachName}</span></span>
        </div>
      </div>

      {/* Schedule */}
      <div className="p-6">
        <h2 className="text-white font-bold text-lg mb-4">{t('this_week')}</h2>
        {program.schedule.map(renderDayCard)}
      </div>

    </div>
  );
};

export default Dashboard;
