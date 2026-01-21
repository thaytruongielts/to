
import React, { useState } from 'react';
import { EXERCISE_DATA } from '../constants';

const ExercisesSection: React.FC = () => {
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, boolean | null>>({});
  const [score, setScore] = useState<number | null>(null);

  const totalQuestions = EXERCISE_DATA.reduce((acc, group) => acc + group.items.length, 0);

  const handleInputChange = (id: string, value: string) => {
    setUserAnswers(prev => ({ ...prev, [id]: value }));
    setResults(prev => ({ ...prev, [id]: null })); // Reset status while typing
  };

  const checkAnswer = (id: string, userAnswer: string, correctAnswers: string | string[]) => {
    const normalize = (s: string) => s.toLowerCase().trim().replace(/[.?!]$/, '');
    const userNorm = normalize(userAnswer);
    
    if (Array.isArray(correctAnswers)) {
      return correctAnswers.some(ans => normalize(ans) === userNorm);
    }
    return normalize(correctAnswers) === userNorm;
  };

  const handleCheckAll = () => {
    const newResults: Record<string, boolean> = {};
    let correctCount = 0;

    EXERCISE_DATA.forEach(group => {
      group.items.forEach(item => {
        const isCorrect = checkAnswer(item.id, userAnswers[item.id] || '', item.answer);
        newResults[item.id] = isCorrect;
        if (isCorrect) correctCount++;
      });
    });

    setResults(newResults);
    const finalScore = (10 * correctCount) / totalQuestions;
    setScore(Number(finalScore.toFixed(1)));
  };

  const resetExercises = () => {
    setUserAnswers({});
    setResults({});
    setScore(null);
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="border-l-4 border-indigo-600 pl-4 py-2">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Bài Tập Thực Hành</h2>
        <p className="text-slate-500 mt-1 italic">Hãy điền đáp án của bạn và nhấn "Kiểm tra kết quả" để chấm điểm.</p>
      </div>

      {score !== null && (
        <div className="sticky top-[4.5rem] z-30 bg-indigo-600 rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 transition-all animate-in zoom-in-95">
          <div className="text-center md:text-left">
            <p className="text-indigo-100 text-sm font-medium uppercase tracking-wider">Điểm số của bạn</p>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <span className="text-5xl font-black">{score}</span>
              <span className="text-2xl opacity-50">/ 10</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={resetExercises}
              className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-xl font-bold transition-colors border border-white/20"
            >
              Làm lại
            </button>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-6 py-2 bg-white text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-colors"
            >
              Xem đáp án sai
            </button>
          </div>
        </div>
      )}

      {EXERCISE_DATA.map((group, gIdx) => (
        <div key={gIdx} className="space-y-6">
          <div className="flex items-center gap-4">
            <h3 className="text-xl font-bold text-slate-800 whitespace-nowrap">{group.title}</h3>
            <div className="h-px bg-slate-200 w-full"></div>
          </div>

          <div className="grid gap-4">
            {group.items.map((item, iIdx) => (
              <div 
                key={item.id} 
                className={`
                  p-5 rounded-2xl border transition-all 
                  ${results[item.id] === true ? 'bg-emerald-50 border-emerald-200' : ''}
                  ${results[item.id] === false ? 'bg-rose-50 border-rose-200' : 'bg-white border-slate-200 shadow-sm'}
                `}
              >
                <div className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-mono text-sm font-bold flex-shrink-0">
                    {iIdx + 1}
                  </span>
                  <div className="flex-1 space-y-3">
                    <p className="text-slate-800 font-medium leading-relaxed">{item.question}</p>
                    <div className="relative group">
                      <input 
                        type="text"
                        placeholder="Nhập đáp án..."
                        className={`
                          w-full px-4 py-2 rounded-xl outline-none border-2 transition-all font-mono text-sm
                          ${results[item.id] === true ? 'border-emerald-500 bg-white text-emerald-700' : ''}
                          ${results[item.id] === false ? 'border-rose-500 bg-white text-rose-700' : 'border-slate-100 bg-slate-50 focus:border-indigo-500 focus:bg-white'}
                        `}
                        value={userAnswers[item.id] || ''}
                        onChange={(e) => handleInputChange(item.id, e.target.value)}
                        disabled={score !== null}
                      />
                      {results[item.id] === true && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500">✓ Đúng</span>
                      )}
                      {results[item.id] === false && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-500">✕ Sai</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="flex justify-center pt-10">
        <button 
          onClick={handleCheckAll}
          disabled={score !== null}
          className="px-12 py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-50 disabled:translate-y-0"
        >
          Nộp Bài & Chấm Điểm
        </button>
      </div>
    </div>
  );
};

export default ExercisesSection;
