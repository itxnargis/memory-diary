import React from 'react'
import MemoryDiaryLanding from './pages/MemoryDiary'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ThemeSelector from './pages/ThemeSelector'
import DiaryPage from './pages/DiaryPage'
import Calendar from './pages/Calender'
import AddEntryPage from './pages/AddEntryPage'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<MemoryDiaryLanding />} />
        <Route path="/theme-selector" element={<ThemeSelector />} />
        <Route path="/diary" element={<DiaryPage />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/add-entry" element={<AddEntryPage />} />

      </Routes>

    </div>
  )
}

export default App
