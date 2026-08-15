import React, { useEffect, useState } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

export const Timer = ({ durationSeconds, onExpire, isSubmitted }) => {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);

  useEffect(() => {
    setTimeLeft(durationSeconds);
  }, [durationSeconds]);

  useEffect(() => {
    if (isSubmitted) return;

    if (timeLeft <= 0) {
      onExpire();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, isSubmitted, onExpire]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const percentageLeft = (timeLeft / durationSeconds) * 100;
  const isUrgent = timeLeft < 60; // Under 1 min
  const isWarning = timeLeft < 180 && !isUrgent; // Under 3 mins

  return (
    <div
      className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl border transition-all duration-300 font-mono ${
        isUrgent
          ? 'bg-rose-950/70 border-rose-500 text-rose-300 animate-pulse shadow-lg shadow-rose-900/40'
          : isWarning
          ? 'bg-amber-950/50 border-amber-500/80 text-amber-300'
          : 'bg-slate-900/80 border-slate-700 text-indigo-300'
      }`}
    >
      {isUrgent ? (
        <AlertTriangle className="w-4 h-4 text-rose-400 animate-bounce" />
      ) : (
        <Clock className="w-4 h-4 text-indigo-400" />
      )}
      <span className="text-sm font-bold tracking-wider">{formattedTime}</span>
      <span className="text-[10px] uppercase font-sans font-semibold tracking-wider opacity-70">
        Left
      </span>
    </div>
  );
};
