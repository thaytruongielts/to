
import React from 'react';
import { GRAMMAR_DATA } from '../constants';

const TransformationSection: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="border-l-4 border-emerald-500 pl-4 py-2">
        <h2 className="text-3xl font-extrabold text-slate-900">II. Biến Đổi Câu</h2>
        <p className="text-slate-500 mt-1">Các cấu trúc tương đương thường gặp trong phần Rewrite.</p>
      </div>

      <div className="grid gap-6">
        {GRAMMAR_DATA.TRANSFORMATION.map((rule, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-emerald-50 px-6 py-4 border-b border-emerald-100">
              <h3 className="font-bold text-emerald-900 flex items-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center bg-emerald-600 text-white rounded-full text-[10px]">{idx + 1}</span>
                {rule.title}
              </h3>
            </div>
            <div className="p-6 space-y-4">
              {rule.content.map((line, lIdx) => (
                <div key={lIdx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-emerald-500 mt-1">●</span>
                  <p className="text-slate-700 font-medium font-mono text-sm leading-relaxed">{line}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransformationSection;
