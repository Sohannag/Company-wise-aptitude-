import React from 'react';
import { Bookmark, Check, CircleDot, HelpCircle } from 'lucide-react';

export const QuestionNav = ({
  questions = [],
  currentIndex = 0,
  userAnswers = {},
  markedForReview = {},
  visitedQuestions = {},
  onSelectQuestion,
  onSubmitClick,
}) => {
  // Count stats
  let answeredCount = 0;
  let markedCount = 0;
  let markedAndAnsweredCount = 0;
  let unattemptedCount = 0;

  questions.forEach((q, idx) => {
    const isAns = userAnswers[q._id] !== undefined && userAnswers[q._id] !== null && userAnswers[q._id] !== -1;
    const isMarked = !!markedForReview[q._id];

    if (isMarked && isAns) {
      markedAndAnsweredCount++;
    } else if (isMarked) {
      markedCount++;
    } else if (isAns) {
      answeredCount++;
    } else {
      unattemptedCount++;
    }
  });

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col h-full shadow-xl">
      {/* Header */}
      <div className="pb-3 border-b border-slate-800 flex items-center justify-between">
        <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
          <CircleDot className="w-4 h-4 text-indigo-400" />
          Question Palette
        </h3>
        <span className="text-xs text-slate-400 font-medium">
          {Object.keys(userAnswers).filter(k => userAnswers[k] !== null && userAnswers[k] !== -1).length} of {questions.length} Solved
        </span>
      </div>

      {/* Status Legend */}
      <div className="grid grid-cols-2 gap-2 py-3 text-[11px] border-b border-slate-800 text-slate-300">
        <div className="flex items-center space-x-1.5">
          <span className="w-3.5 h-3.5 rounded bg-emerald-500 inline-block"></span>
          <span>Answered ({answeredCount})</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-3.5 h-3.5 rounded bg-purple-600 inline-block"></span>
          <span>Marked ({markedCount})</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-3.5 h-3.5 rounded bg-amber-500 inline-block"></span>
          <span>Marked & Solved ({markedAndAnsweredCount})</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <span className="w-3.5 h-3.5 rounded bg-slate-800 border border-slate-700 inline-block"></span>
          <span>Unattempted ({unattemptedCount})</span>
        </div>
      </div>

      {/* Question Number Matrix */}
      <div className="flex-1 overflow-y-auto py-3 pr-1">
        <div className="grid grid-cols-5 gap-2">
          {questions.map((q, idx) => {
            const isCurrent = idx === currentIndex;
            const isAns = userAnswers[q._id] !== undefined && userAnswers[q._id] !== null && userAnswers[q._id] !== -1;
            const isMarked = !!markedForReview[q._id];
            const isVisited = !!visitedQuestions[q._id];

            let buttonBg = 'bg-slate-800/80 text-slate-400 border border-slate-700 hover:bg-slate-700';

            if (isMarked && isAns) {
              buttonBg = 'bg-amber-500/20 text-amber-300 border border-amber-500 font-bold';
            } else if (isMarked) {
              buttonBg = 'bg-purple-600/30 text-purple-300 border border-purple-500 font-bold';
            } else if (isAns) {
              buttonBg = 'bg-emerald-600 text-white font-bold shadow-sm shadow-emerald-700/50';
            } else if (isVisited) {
              buttonBg = 'bg-rose-950/40 text-rose-300 border border-rose-800/60';
            }

            return (
              <button
                key={q._id || idx}
                onClick={() => onSelectQuestion(idx)}
                className={`relative h-9 rounded-lg text-xs font-semibold flex items-center justify-center transition-all ${buttonBg} ${
                  isCurrent ? 'ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-950 scale-105 z-10' : ''
                }`}
                title={`Question ${idx + 1}`}
              >
                <span>{idx + 1}</span>
                {isMarked && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-purple-500 rounded-full border border-slate-950"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Finish & Submit Button */}
      <div className="pt-3 border-t border-slate-800">
        <button
          onClick={onSubmitClick}
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-indigo-600/30 transition transform active:scale-95 flex items-center justify-center gap-2"
        >
          <Check className="w-4 h-4" />
          Submit Mock Test
        </button>
      </div>
    </div>
  );
};
