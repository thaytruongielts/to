
import React, { useState } from 'react';
import { SectionType } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import VerbsSection from './components/VerbsSection';
import TransformationSection from './components/TransformationSection';
import ComparisonSection from './components/ComparisonSection';
import PhrasesSection from './components/PhrasesSection';
import ExercisesSection from './components/ExercisesSection';
import GeminiChat from './components/GeminiChat';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionType>(SectionType.VERBS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case SectionType.VERBS:
        return <VerbsSection />;
      case SectionType.TRANSFORMATION:
        return <TransformationSection />;
      case SectionType.COMPARISON:
        return <ComparisonSection />;
      case SectionType.PHRASES:
        return <PhrasesSection />;
      case SectionType.EXERCISES:
        return <ExercisesSection />;
      case SectionType.AI_TUTOR:
        return <GeminiChat />;
      default:
        return <VerbsSection />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Toggle Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={(s) => {
          setActiveSection(s);
          setIsSidebarOpen(false);
        }}
        isOpen={isSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        <Header onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            {renderSection()}
          </div>
        </main>

        <footer className="bg-slate-50 border-t border-slate-200 py-4 px-8 text-center text-sm text-slate-500">
          <p>© 2024 Tổng Ôn Tiếng Anh Tuyển Sinh 10. Chúc các bạn thi tốt!</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
