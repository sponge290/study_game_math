import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Chapter } from '../types';

interface MainLayoutProps {
  chapters: Chapter[];
  currentChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({
  chapters,
  currentChapterId,
  onSelectChapter,
  children,
}) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Sidebar
        chapters={chapters}
        currentChapterId={currentChapterId}
        onSelectChapter={onSelectChapter}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white/80 backdrop-blur-lg border-b border-slate-200/50 flex items-center justify-between px-4 lg:px-8 shadow-sm">
          <button
            onClick={() => setIsMobileSidebarOpen(true)}
            className="lg:hidden p-3 rounded-xl text-slate-600 hover:bg-slate-100 transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="flex-1" />
          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse" />
              <span className="text-slate-600 text-sm font-medium">高等数学 · 第6章</span>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
