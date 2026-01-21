
import React from 'react';
import { SectionType } from '../types';

interface SidebarProps {
  activeSection: SectionType;
  setActiveSection: (section: SectionType) => void;
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, isOpen }) => {
  const menuItems = [
    { type: SectionType.VERBS, label: "I. Động Từ", icon: "📚" },
    { type: SectionType.TRANSFORMATION, label: "II. Biến Đổi Câu", icon: "🔄" },
    { type: SectionType.COMPARISON, label: "III. So Sánh", icon: "⚖️" },
    { type: SectionType.PHRASES, label: "IV. Thành Ngữ/Cụm Từ", icon: "📝" },
    { type: SectionType.EXERCISES, label: "Bài Tập Thực Hành", icon: "✏️" },
    { type: SectionType.AI_TUTOR, label: "Gia Sư AI (Gemini)", icon: "✨" },
  ];

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      md:relative md:translate-x-0 md:flex md:flex-col
    `}>
      <div className="p-6">
        <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
          <span className="text-blue-400">ENG</span> 10 REVIEW
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-semibold">Study Material</p>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.type}
            onClick={() => setActiveSection(item.type)}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
              ${activeSection === item.type 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'}
            `}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="bg-slate-800 rounded-xl p-4 text-xs text-slate-400">
          <p className="font-semibold text-slate-200 mb-1">Mục tiêu:</p>
          <p>Ôn luyện kiến thức cốt lõi giúp học sinh đạt điểm cao kỳ thi vào 10.</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
