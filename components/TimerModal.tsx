
import React, { useEffect, useState } from 'react';
import { X, Minus, Plus, Play, Pause, RefreshCw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface TimerModalProps {
  initialSeconds: number;
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const TimerModal: React.FC<TimerModalProps> = ({ initialSeconds, isOpen, onClose, onComplete }) => {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);

  // Reset timer when opened with new initialSeconds
  useEffect(() => {
    if (isOpen) {
      setTimeLeft(initialSeconds);
      setIsActive(true);
    }
  }, [isOpen, initialSeconds]);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      onComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, onComplete]);

  if (!isOpen) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const adjustTime = (amount: number) => {
    setTimeLeft((prev) => Math.max(0, prev + amount));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
        onClick={onClose}
      ></div>

      {/* Timer Card */}
      <div className="bg-gym-card w-full sm:w-96 p-6 rounded-t-3xl sm:rounded-3xl border-t-2 sm:border-2 border-gym-primary shadow-2xl pointer-events-auto transform transition-transform duration-300 ease-out flex flex-col items-center gap-6 pb-12 sm:pb-6">
        
        <div className="w-full flex justify-between items-center">
          <h3 className="text-gym-primary text-lg font-bold uppercase tracking-wider">{t('rest_timer')}</h3>
          <button onClick={onClose} className="p-2 text-gym-muted hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="relative">
          {/* Progress Circle Visual */}
          <div className="w-48 h-48 rounded-full border-4 border-gym-card flex items-center justify-center relative bg-gym-bg shadow-inner">
             <div className="absolute inset-0 rounded-full border-4 border-gym-primary opacity-30"></div>
             <span className={`text-6xl font-black font-mono tracking-tighter ${timeLeft < 10 ? 'text-gym-accent' : 'text-white'}`}>
               {formatTime(timeLeft)}
             </span>
          </div>
        </div>

        <div className="flex gap-4 items-center w-full justify-center">
            <button 
                onClick={() => adjustTime(-10)} 
                className="w-12 h-12 rounded-full bg-gym-bg border border-gym-muted flex items-center justify-center text-gym-muted active:scale-95 transition"
            >
                <Minus size={20} />
            </button>

            <button 
                onClick={() => setIsActive(!isActive)}
                className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg active:scale-95 transition ${isActive ? 'bg-amber-500' : 'bg-gym-primary'}`}
            >
                {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
            </button>

            <button 
                onClick={() => adjustTime(10)} 
                className="w-12 h-12 rounded-full bg-gym-bg border border-gym-muted flex items-center justify-center text-gym-muted active:scale-95 transition"
            >
                <Plus size={20} />
            </button>
        </div>

        <button 
            onClick={() => { setTimeLeft(initialSeconds); setIsActive(true); }}
            className="flex items-center gap-2 text-sm text-gym-muted hover:text-white uppercase tracking-wide font-semibold"
        >
            <RefreshCw size={14} /> {t('reset')}
        </button>

      </div>
    </div>
  );
};

export default TimerModal;
