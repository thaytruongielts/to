
import React, { useState, useMemo } from 'react';
import { PHRASES_DATA } from '../constants';

const PhrasesSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPhrases = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return PHRASES_DATA;
    return PHRASES_DATA.filter(
      p => p.key.toLowerCase().includes(term) || p.meaning.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="border-l-4 border-indigo-500 pl-4 py-2">
        <h2 className="text-3xl font-extrabold text-slate-900">IV. Thành Ngữ & Cụm Từ</h2>
        <p className="text-slate-500 mt-1">Tra cứu nhanh các cụm từ (Phrasal verbs/Idioms) thông dụng.</p>
      </div>

      <div className="sticky top-[4.5rem] z-20 bg-white pt-2 pb-4">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Tìm kiếm cụm từ hoặc ý nghĩa..." 
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-2 border-slate-100 focus:border-indigo-500 focus:bg-white outline-none transition-all shadow-sm group-hover:shadow-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {filteredPhrases.length > 0 ? (
          filteredPhrases.map((item, idx) => (
            <div key={idx} className="group bg-white p-4 rounded-xl border border-slate-200 hover:border-indigo-200 hover:shadow-sm transition-all flex items-center justify-between gap-3">
              <div className="flex-1">
                <p className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{item.key}</p>
                <p className="text-sm text-slate-500">{item.meaning}</p>
              </div>
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-[10px] text-slate-300 font-mono">
                {idx + 1}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-400">
            <p className="text-4xl mb-2">🔍</p>
            <p>Không tìm thấy cụm từ nào khớp với "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhrasesSection;
