import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import ProjectPage from './Pages/ProjectPage'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/contact' element={<Navigate to='/' state={{ scrollTo: 'contato' }} replace />} />
      <Route path='/:projectId' element={<ProjectPage />} />
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}

export default App
