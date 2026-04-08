import { useState } from 'react';
import { Chapter } from '../types';
import chaptersData from '../data/chapters';

export const useChapter = () => {
  const [chapters] = useState<Chapter[]>(chaptersData);
  const [currentChapterId, setCurrentChapterId] = useState<string>(chaptersData[0].id);

  const currentChapter = chapters.find(chapter => chapter.id === currentChapterId) || chapters[0];

  const selectChapter = (chapterId: string) => {
    setCurrentChapterId(chapterId);
  };

  return {
    chapters,
    currentChapter,
    currentChapterId,
    selectChapter,
  };
};
