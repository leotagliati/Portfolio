import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Project1Page from './Pages/Project1Page'
import Project2Page from './Pages/Project2Page'
import Project3Page from './Pages/Project3Page'
import ContactPage from './Pages/ContactPage'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/sword-of-obsessia' element={<Project1Page />} />
      <Route path='/fantasy-char-creator' element={<Project2Page />} />
      <Route path='/website-portfolio' element={<Project3Page />} />
      <Route path='/contact' element={<ContactPage />} />
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}

export default App
