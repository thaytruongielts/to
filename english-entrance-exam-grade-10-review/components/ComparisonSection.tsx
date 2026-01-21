
import React from 'react';
import { GRAMMAR_DATA } from '../constants';

const ComparisonSection: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="border-l-4 border-amber-500 pl-4 py-2">
        <h2 className="text-3xl font-extrabold text-slate-900">III. So Sánh</h2>
        <p className="text-slate-500 mt-1">So sánh bằng, so sánh hơn và so sánh nhất.</p>
      </div>

      <div className="grid gap-6">
        {GRAMMAR_DATA.COMPARISON.map((rule, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-amber-50 px-6 py-4 border-b border-amber-100">
              <h3 className="font-bold text-amber-900">{rule.title}</h3>
            </div>
            <div className="p-6">
              {rule.content.map((line, lIdx) => (
                <div key={lIdx} className="p-4 bg-amber-50/30 rounded-xl border border-amber-100 mb-2 last:mb-0">
                  <p className="font-mono text-amber-800 font-semibold">{line}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-slate-900 rounded-2xl p-8 text-white">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="text-amber-400">⚠️</span> Lưu ý quan trọng
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <p className="font-semibold text-amber-400">1. Tính từ ngắn/dài:</p>
              <ul className="text-sm text-slate-300 list-disc pl-4 space-y-1">
                <li>Ngắn: 1 âm tiết (tall, big...)</li>
                <li>Ngắn (đặc biệt): 2 âm tiết tận cùng y, er, ow, et, le.</li>
                <li>Dài: 2 âm tiết trở lên còn lại.</li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="font-semibold text-amber-400">2. Tính từ đặc biệt:</p>
              <div className="text-xs space-y-2 font-mono text-slate-400">
                <p>good/well → better → best</p>
                <p>bad/badly → worse → worst</p>
                <p>far → farther/further → farthest</p>
                <p>many/much → more → most</p>
                <p>little → less → least</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonSection;
