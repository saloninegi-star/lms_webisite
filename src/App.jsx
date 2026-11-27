import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Webinars from './pages/Webinars'
import Classes from './pages/Classes'
import Mentors from './pages/Mentors'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/webinars" element={<Webinars />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/mentors" element={<Mentors />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
