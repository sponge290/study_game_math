import MainLayout from './components/MainLayout'
import { useChapter } from './hooks/useChapter'
import ChapterContent from './components/ChapterContent'

function App() {
  const { chapters, currentChapter, currentChapterId, selectChapter } = useChapter()

  return (
    <MainLayout
      chapters={chapters}
      currentChapterId={currentChapterId}
      onSelectChapter={selectChapter}
    >
      <ChapterContent chapter={currentChapter} />
    </MainLayout>
  )
}

export default App
