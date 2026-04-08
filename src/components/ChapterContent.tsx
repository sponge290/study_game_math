import React, { useState } from 'react';
import { Chapter } from '../types';

interface ChapterContentProps {
  chapter: Chapter;
}

const ChapterContent: React.FC<ChapterContentProps> = ({ chapter }) => {
  const [expandedExercises, setExpandedExercises] = useState<Set<string>>(new Set());

  const toggleExercise = (exerciseId: string) => {
    const newExpanded = new Set(expandedExercises);
    if (newExpanded.has(exerciseId)) {
      newExpanded.delete(exerciseId);
    } else {
      newExpanded.add(exerciseId);
    }
    setExpandedExercises(newExpanded);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">{chapter.title}</h1>
        <div className="h-1 w-24 bg-white/50 rounded-full mt-4" />
      </div>

      {chapter.sections.map((section) => (
        <div key={section.id} className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-6 border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
            <span className="w-2 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-4" />
            {section.title}
          </h2>

          {section.subsections.map((subsection) => (
            <div key={subsection.id} className="mb-6 last:mb-0">
              <h3 className="text-xl font-semibold text-slate-700 mb-4">{subsection.title}</h3>
              
              {subsection.content && (
                <div className="bg-slate-50 rounded-xl p-5 mb-4 border border-slate-200">
                  <p className="text-slate-700 leading-relaxed">{subsection.content}</p>
                </div>
              )}

              {subsection.exercises && subsection.exercises.length > 0 && (
                <div className="space-y-4">
                  {subsection.exercises.map((exercise) => (
                    <div key={exercise.id} className="border border-slate-200 rounded-xl overflow-hidden">
                      <div className="bg-slate-50 px-5 py-4 border-b border-slate-200 flex justify-between items-center">
                        <span className="font-medium text-slate-800">{exercise.title}</span>
                        {exercise.answer && (
                          <button
                            onClick={() => toggleExercise(exercise.id)}
                            className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors text-sm font-medium"
                          >
                            {expandedExercises.has(exercise.id) ? '隐藏答案' : '查看答案'}
                          </button>
                        )}
                      </div>
                      {exercise.answer && expandedExercises.has(exercise.id) && (
                        <div className="px-5 py-4 bg-gradient-to-r from-green-50 to-emerald-50 border-t border-green-100">
                          <div className="text-green-800 font-medium mb-2">答案：</div>
                          <p className="text-green-700">{exercise.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ChapterContent;
