import React, { useState } from 'react';
import { X, BookOpen, Calculator, Sparkles, Copy, Check } from 'lucide-react';

export const CheatsheetModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('quant');
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!isOpen) return null;

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const formulaData = {
    quant: [
      {
        title: 'Time & Work (Combined Formula)',
        formula: 'If A takes X days and B takes Y days: (X * Y) / (X + Y) days',
        example: 'A takes 20 mins, B takes 30 mins -> (20*30)/(20+30) = 600/50 = 12 mins'
      },
      {
        title: 'Speed, Distance & Time Units',
        formula: 'km/hr to m/s: multiply by (5/18) | m/s to km/hr: multiply by (18/5)',
        example: '60 km/hr = 60 * (5/18) = 50/3 m/s = 16.67 m/s'
      },
      {
        title: 'Boats & Streams',
        formula: 'Downstream = u + v | Upstream = u - v | Boat in still water = (Downstream + Upstream) / 2',
        example: 'Still speed = 13 km/h, stream = 4 km/h -> Downstream = 17 km/h'
      },
      {
        title: 'Difference between CI & SI for 2 Years',
        formula: 'Diff = P * (R / 100)^2',
        example: 'Diff = 65, R = 10% -> 65 = P * (1/100) -> P = Rs. 6500'
      },
      {
        title: 'Permutations with Repeated Units',
        formula: 'Total = (n!) / (p! * q!)',
        example: 'Arranging LEADING keeping vowels (E,A,I) together = 5! * 3! = 120 * 6 = 720'
      },
      {
        title: 'Profit & Loss Base Formula',
        formula: 'CP = (SP * 100) / (100 + Gain%) | SP = CP * (1 + Gain%/100)',
        example: 'SP = Rs. 650 with 30% gain -> CP = (650 * 100) / 130 = Rs. 500'
      }
    ],
    logical: [
      {
        title: 'Clock Hand Angle Formula',
        formula: 'Angle = |(30 * H) - (11/2 * M)|',
        example: 'At 3:40 -> |(30*3) - (5.5*40)| = |90 - 220| = 130 degrees'
      },
      {
        title: 'Opposite Faces in Standard Circle Seating',
        formula: 'For N people in a circle: opposite position = (Current Index + N/2)',
        example: '6 friends (A,B,C,D,E,F): Person at pos 1 is opposite to pos 4'
      },
      {
        title: 'Number Cube Series Pattern',
        formula: 'n^3 - 1 or n^3 + 1 series',
        example: '7, 26, 63, 124, 215 -> 2^3-1, 3^3-1, 4^3-1, 5^3-1, 6^3-1 -> next is 7^3-1 = 342'
      },
      {
        title: 'Blood Relations Rule of Thumb',
        formula: '"Only son of my mother" = Self (if speaker is male) | "Son of only son" = My Son',
        example: 'Directly resolves 1-mark TCS reasoning questions in <10 seconds'
      }
    ],
    verbal: [
      {
        title: 'Subject-Verb Agreement: "Neither of / Either of"',
        formula: 'Neither of / Either of + Plural Noun -> Takes SINGULAR verb',
        example: '"Neither of the candidates WAS selected" (NOT were selected)'
      },
      {
        title: 'Correlative Conjunctions',
        formula: 'Do NOT use "but" or "yet" immediately following "Although / Even though"',
        example: '"Although he worked hard, he failed" (Correct: comma only)'
      },
      {
        title: 'Preposition of Time: Since vs For',
        formula: '"Since" + specific point in time (2018, Monday) | "For" + duration (5 years, 3 hours)',
        example: 'Living here since 2018 / Living here for 8 years'
      }
    ]
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Campus Aptitude Formula Cheatsheet</h3>
              <p className="text-xs text-slate-400">Quick shortcut rules tested in TCS, Infosys & Wipro rounds</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/40 px-5 pt-2 gap-2 text-xs">
          {[
            { id: 'quant', label: 'Quantitative Aptitude' },
            { id: 'logical', label: 'Logical & Reasoning' },
            { id: 'verbal', label: 'Verbal & Grammar Rules' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-2.5 px-3 font-semibold border-b-2 transition ${
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content List */}
        <div className="p-5 overflow-y-auto space-y-3.5 flex-1">
          {formulaData[activeTab].map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 transition space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">{item.title}</span>
                <button
                  onClick={() => handleCopy(item.formula, idx)}
                  className="text-[11px] text-slate-400 hover:text-indigo-300 flex items-center gap-1 font-mono"
                  title="Copy formula"
                >
                  {copiedIndex === idx ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="p-2 rounded-lg bg-indigo-950/30 border border-indigo-900/40 font-mono text-xs text-indigo-300">
                {item.formula}
              </div>
              <div className="text-[11px] text-slate-400 italic">
                Eg: {item.example}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-950 text-right">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition"
          >
            Got it, Back to Prep
          </button>
        </div>

      </div>
    </div>
  );
};
