import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { testAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Timer } from '../components/Timer';
import { QuestionNav } from '../components/QuestionNav';
import { Modal } from '../components/Modal';
import { 
  ArrowLeft, 
  ArrowRight, 
  Bookmark, 
  RotateCcw, 
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  FileEdit,
  Maximize2,
  Minimize2,
  Trash2,
  Calculator,
  Type
} from 'lucide-react';

export const TestScreen = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, loginAsDemo } = useAuth();

  const companyParam = searchParams.get('company') || 'all';
  const categoryParam = searchParams.get('category') || 'all';
  const difficultyParam = searchParams.get('difficulty') || 'all';
  const countParam = parseInt(searchParams.get('count')) || 10;
  const durationParam = parseInt(searchParams.get('duration')) || 10;

  // Test State
  const [testData, setTestData] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { [qId]: selectedIndex }
  const [markedForReview, setMarkedForReview] = useState({}); // { [qId]: boolean }
  const [visitedQuestions, setVisitedQuestions] = useState({}); // { [qId]: boolean }
  const [questionTimeSpent, setQuestionTimeSpent] = useState({}); // { [qId]: seconds }

  // Human student tools: Scratchpad & Font Size
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [scratchNotes, setScratchNotes] = useState('');
  const [fontSize, setFontSize] = useState('text-base'); // text-sm, text-base, text-lg
  const [activeSectionTab, setActiveSectionTab] = useState('all');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Modals & Drawers
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showTimeUpModal, setShowTimeUpModal] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Time tracking ref
  const startTimeRef = useRef(Date.now());
  const currentQuestionStartRef = useRef(Date.now());

  // 1. Fetch test questions on mount
  useEffect(() => {
    const fetchTest = async () => {
      setLoading(true);
      try {
        const res = await testAPI.generateTest({
          company: companyParam,
          category: categoryParam,
          difficulty: difficultyParam,
          count: countParam,
          duration: durationParam,
        });

        if (res.data.success && res.data.data.questions.length > 0) {
          setTestData(res.data.data);
          setQuestions(res.data.data.questions);
          setVisitedQuestions({ [res.data.data.questions[0]._id]: true });
          startTimeRef.current = Date.now();
          currentQuestionStartRef.current = Date.now();
        } else {
          setError('Could not load questions. Please check connection and try again.');
        }
      } catch (err) {
        console.error('Test generation error:', err);
        setError(err.response?.data?.message || 'Error generating test.');
      } finally {
        setLoading(false);
      }
    };

    fetchTest();
  }, [companyParam, categoryParam, difficultyParam, countParam, durationParam]);

  // Track time spent on active question
  const recordQuestionTime = (index) => {
    if (!questions[index]) return;
    const qId = questions[index]._id;
    const now = Date.now();
    const elapsed = Math.round((now - currentQuestionStartRef.current) / 1000);
    setQuestionTimeSpent((prev) => ({
      ...prev,
      [qId]: (prev[qId] || 0) + elapsed,
    }));
    currentQuestionStartRef.current = now;
  };

  // Switch question
  const handleSelectQuestion = (index) => {
    if (index === currentIndex) return;
    recordQuestionTime(currentIndex);
    setCurrentIndex(index);
    if (questions[index]) {
      setVisitedQuestions((prev) => ({ ...prev, [questions[index]._id]: true }));
    }
    setIsPaletteOpen(false);
  };

  // Option selection
  const handleSelectOption = (optionIndex) => {
    if (!questions[currentIndex]) return;
    const qId = questions[currentIndex]._id;
    setUserAnswers((prev) => ({
      ...prev,
      [qId]: optionIndex,
    }));
  };

  // Clear answer
  const handleClearResponse = () => {
    if (!questions[currentIndex]) return;
    const qId = questions[currentIndex]._id;
    setUserAnswers((prev) => {
      const copy = { ...prev };
      delete copy[qId];
      return copy;
    });
  };

  // Toggle review mark
  const handleToggleMarkReview = () => {
    if (!questions[currentIndex]) return;
    const qId = questions[currentIndex]._id;
    setMarkedForReview((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  // Save & Next
  const handleSaveAndNext = () => {
    recordQuestionTime(currentIndex);
    if (currentIndex < questions.length - 1) {
      handleSelectQuestion(currentIndex + 1);
    } else {
      setShowSubmitModal(true);
    }
  };

  // Mark & Next
  const handleMarkAndNext = () => {
    handleToggleMarkReview();
    recordQuestionTime(currentIndex);
    if (currentIndex < questions.length - 1) {
      handleSelectQuestion(currentIndex + 1);
    }
  };

  // Submit test
  const handleSubmitTest = async () => {
    if (submitting) return;
    setSubmitting(true);
    recordQuestionTime(currentIndex);

    try {
      if (!isAuthenticated) {
        await loginAsDemo();
      }

      const totalTimeElapsed = Math.round((Date.now() - startTimeRef.current) / 1000);

      const submissionAnswers = questions.map((q) => ({
        questionId: q._id,
        selectedOption: userAnswers[q._id] !== undefined ? userAnswers[q._id] : -1,
        timeSpentSeconds: questionTimeSpent[q._id] || 0,
      }));

      const payload = {
        title: testData?.title || 'Placement Practice Test',
        company: testData?.company || 'General',
        category: testData?.category || 'mixed',
        timeTaken: totalTimeElapsed,
        totalTimeLimit: testData?.durationSeconds || 600,
        answers: submissionAnswers,
      };

      const res = await testAPI.submitTest(payload);

      if (res.data.success) {
        const attemptResult = res.data.data;
        sessionStorage.setItem(`attempt_${attemptResult.attemptId}`, JSON.stringify(attemptResult));
        navigate(`/results/${attemptResult.attemptId}`, { replace: true });
      }
    } catch (err) {
      console.error('Submission failed:', err);
      alert('Error submitting test: ' + (err.response?.data?.message || err.message));
      setSubmitting(false);
    }
  };

  const handleTimeExpire = () => {
    setShowTimeUpModal(true);
    setTimeout(() => {
      handleSubmitTest();
    }, 1500);
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 border-3 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="text-xs font-semibold text-slate-300">Loading Aptitude Assessment Questions...</div>
      </div>
    );
  }

  if (error || questions.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-16 space-y-4">
        <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-800/80 text-rose-300 text-xs">
          {error || 'No questions available for this selection.'}
        </div>
        <button
          onClick={() => navigate('/practice')}
          className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
        >
          Return to Practice Arena
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const selectedOption = userAnswers[currentQ?._id];
  const isMarked = !!markedForReview[currentQ?._id];

  // Distinct categories present in this test
  const categoriesInTest = Array.from(new Set(questions.map(q => q.category)));

  return (
    <div className="max-w-7xl mx-auto space-y-3 pb-10">
      
      {/* Test Control Header */}
      <div className="rounded-xl bg-slate-900 border border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        
        <div className="flex items-center space-x-3">
          <div className="text-xs font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>{testData?.title}</span>
          </div>
          <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-950 text-indigo-300 border border-slate-800">
            {testData?.company} Pattern
          </span>
        </div>

        {/* Action Tools: Font Size, Scratchpad & Timer */}
        <div className="flex items-center space-x-2.5">
          
          {/* Font Size Toggle */}
          <div className="hidden sm:flex items-center space-x-1 bg-slate-950 border border-slate-800 rounded-lg p-0.5">
            <button
              onClick={() => setFontSize('text-sm')}
              className={`px-2 py-0.5 text-[10px] font-bold rounded ${fontSize === 'text-sm' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}
              title="Small text"
            >
              A-
            </button>
            <button
              onClick={() => setFontSize('text-base')}
              className={`px-2 py-0.5 text-[10px] font-bold rounded ${fontSize === 'text-base' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}
              title="Default text"
            >
              A
            </button>
            <button
              onClick={() => setFontSize('text-lg')}
              className={`px-2 py-0.5 text-[10px] font-bold rounded ${fontSize === 'text-lg' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}
              title="Large text"
            >
              A+
            </button>
          </div>

          {/* Rough Scratchpad Toggle */}
          <button
            onClick={() => setShowScratchpad(!showScratchpad)}
            className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
              showScratchpad
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:text-white'
            }`}
            title="Rough Sheet for Calculations"
          >
            <FileEdit className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Rough Sheet</span>
          </button>

          {/* Timer */}
          <Timer
            durationSeconds={testData?.durationSeconds || 600}
            onExpire={handleTimeExpire}
            isSubmitted={submitting}
          />

          <button
            onClick={() => setIsPaletteOpen(!isPaletteOpen)}
            className="lg:hidden p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
            title="Question Palette"
          >
            {isPaletteOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        
        {/* Left Side: Question Display */}
        <div className="lg:col-span-8 space-y-3">
          
          {/* Sectional Switcher Bar */}
          {categoriesInTest.length > 1 && (
            <div className="flex items-center gap-1.5 bg-slate-900/60 p-1 rounded-xl border border-slate-800 text-xs overflow-x-auto">
              <span className="text-[10px] uppercase font-bold text-slate-400 px-2">Section:</span>
              {categoriesInTest.map((cat) => {
                const isCurrentCat = currentQ?.category === cat;
                const catName = cat === 'quant' ? 'Quantitative' : cat === 'logical' ? 'Reasoning' : 'Verbal';
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      const firstInCat = questions.findIndex(q => q.category === cat);
                      if (firstInCat !== -1) handleSelectQuestion(firstInCat);
                    }}
                    className={`px-3 py-1 rounded-lg font-semibold text-xs transition ${
                      isCurrentCat
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {catName}
                  </button>
                );
              })}
            </div>
          )}

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-7 shadow-lg flex flex-col justify-between min-h-[440px]">
            
            <div>
              {/* Question Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-800 text-xs">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded bg-indigo-600 text-white font-mono font-bold text-xs">
                    Question {currentIndex + 1}
                  </span>
                  <span className="text-slate-400">of {questions.length}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-950 text-slate-300 capitalize border border-slate-800">
                    {currentQ?.category === 'quant' ? 'Quantitative Aptitude' : currentQ?.category === 'logical' ? 'Logical Reasoning' : 'Verbal Ability'}
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-[11px] text-slate-400 font-mono">
                  <span>Marks: <strong className="text-emerald-400">+1.0</strong> / <strong className="text-rose-400">-0.0</strong></span>
                </div>
              </div>

              {/* Question Statement */}
              <div className="py-5">
                <p className={`${fontSize} font-medium text-slate-100 leading-relaxed whitespace-pre-line`}>
                  {currentQ?.text}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-2.5 pt-1">
                {currentQ?.options?.map((option, optIdx) => {
                  const isSelected = selectedOption === optIdx;
                  const optionLetters = ['A', 'B', 'C', 'D', 'E'];

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(optIdx)}
                      className={`w-full p-3.5 rounded-xl text-left border transition-all flex items-center space-x-3 group ${
                        isSelected
                          ? 'bg-indigo-600/15 border-indigo-500 text-white font-semibold'
                          : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-950'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold font-mono transition-colors ${
                          isSelected
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-white'
                        }`}
                      >
                        {optionLetters[optIdx] || optIdx + 1}
                      </div>
                      <span className="text-xs sm:text-sm flex-1 leading-normal">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="pt-5 mt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleClearResponse}
                  disabled={selectedOption === undefined}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear Answer</span>
                </button>

                <button
                  onClick={handleMarkAndNext}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition flex items-center gap-1.5 ${
                    isMarked
                      ? 'bg-purple-600/20 border-purple-500 text-purple-300'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Bookmark className={`w-3 h-3 ${isMarked ? 'fill-current' : ''}`} />
                  <span>{isMarked ? 'Marked for Review' : 'Mark for Review'}</span>
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleSelectQuestion(currentIndex - 1)}
                  disabled={currentIndex === 0}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 text-xs font-semibold disabled:opacity-30 disabled:pointer-events-none transition flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>

                <button
                  onClick={handleSaveAndNext}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition flex items-center gap-1"
                >
                  <span>{currentIndex === questions.length - 1 ? 'Save & Submit' : 'Save & Next'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Rough Scratchpad Drawer (When Opened) */}
          {showScratchpad && (
            <div className="rounded-2xl bg-slate-900 border border-amber-500/30 p-4 space-y-2 shadow-lg animate-fade-in">
              <div className="flex justify-between items-center pb-1.5 border-b border-slate-800 text-xs font-bold text-amber-300">
                <div className="flex items-center space-x-1.5">
                  <FileEdit className="w-4 h-4" />
                  <span>Rough Sheet Scratchpad (Notes will remain during the test)</span>
                </div>
                <button
                  onClick={() => setScratchNotes('')}
                  className="text-slate-400 hover:text-rose-400 text-[11px] flex items-center gap-1"
                  title="Clear scratchpad"
                >
                  <Trash2 className="w-3 h-3" /> Clear
                </button>
              </div>
              <textarea
                value={scratchNotes}
                onChange={(e) => setScratchNotes(e.target.value)}
                placeholder="Type rough calculations, ratio steps, formulas here..."
                rows={3}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 placeholder-slate-500 font-mono focus:outline-none focus:border-amber-500"
              />
            </div>
          )}

        </div>

        {/* Right Side: Question Navigator Palette */}
        <div className={`lg:col-span-4 ${isPaletteOpen ? 'block' : 'hidden lg:block'}`}>
          <div className="sticky top-16">
            <QuestionNav
              questions={questions}
              currentIndex={currentIndex}
              userAnswers={userAnswers}
              markedForReview={markedForReview}
              visitedQuestions={visitedQuestions}
              onSelectQuestion={handleSelectQuestion}
              onSubmitClick={() => setShowSubmitModal(true)}
            />
          </div>
        </div>

      </div>

      {/* Confirmation Submit Modal */}
      <Modal
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        onConfirm={handleSubmitTest}
        title="Submit Aptitude Assessment?"
        message={`You have answered ${Object.keys(userAnswers).length} of ${questions.length} questions. Once submitted, your scores and category breakdown will be calculated.`}
        confirmText={submitting ? 'Grading Responses...' : 'Confirm Submission'}
        cancelText="Return to Questions"
      />

      {/* Time Up Alert Modal */}
      <Modal
        isOpen={showTimeUpModal}
        onClose={() => {}}
        onConfirm={handleSubmitTest}
        title="Timer Expired"
        message="The test duration has elapsed. Submitting responses for automatic grading..."
        confirmText="View Scorecard"
        isWarning={true}
        cancelText=""
      />

    </div>
  );
};
