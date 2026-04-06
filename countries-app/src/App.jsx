import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CountryPage from './pages/CountryPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/country/:code" element={<CountryPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
