import React from 'react';
import { Chapter } from '../types';

interface SidebarProps {
  chapters: Chapter[];
  currentChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  chapters,
  currentChapterId,
  onSelectChapter,
  isMobileOpen,
  onCloseMobile,
}) => {
  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}
      <aside
        className={`fixed lg:static z-50 h-screen w-80 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-700 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-20 flex items-center justify-center border-b border-slate-700 bg-slate-900/50">
          <h1 className="text-2xl font-bold text-white">多元函数积分学</h1>
        </div>
        <nav className="p-4">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">
            第6章目录
          </h2>
          <ul className="space-y-1">
            {chapters.map((chapter) => (
              <li key={chapter.id}>
                <button
                  onClick={() => {
                    onSelectChapter(chapter.id);
                    onCloseMobile();
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 group ${
                    currentChapterId === chapter.id
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                      : 'text-slate-300 hover:bg-slate-700/50 hover:text-white border border-transparent hover:border-slate-600'
                  }`}
                >
                  <div className="font-medium text-sm leading-relaxed">{chapter.title}</div>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
