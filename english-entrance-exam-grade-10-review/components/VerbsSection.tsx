
import React from 'react';
import { GRAMMAR_DATA } from '../constants';

const VerbsSection: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="border-l-4 border-blue-500 pl-4 py-2">
        <h2 className="text-3xl font-extrabold text-slate-900">I. Động Từ (Verbs)</h2>
        <p className="text-slate-500 mt-1">Hệ thống thì và cấu trúc động từ quan trọng.</p>
      </div>

      <div className="grid gap-6">
        {GRAMMAR_DATA.VERBS.map((rule, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all hover:shadow-md">
            <div className="bg-blue-50 px-6 py-4 border-b border-blue-100">
              <h3 className="font-bold text-blue-900 flex items-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center bg-blue-600 text-white rounded-full text-[10px]">{idx + 1}</span>
                {rule.title}
              </h3>
            </div>
            <div className="p-6 space-y-3">
              {rule.content.map((line, lIdx) => (
                <p key={lIdx} className="text-slate-700 leading-relaxed">
                  {line.split(':').map((part, pIdx) => (
                    pIdx === 0 ? <strong key={pIdx} className="text-slate-900">{part}:</strong> : <span key={pIdx}>{part}</span>
                  ))}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VerbsSection;
