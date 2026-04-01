import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Instructors from './pages/Instructors'
import Login from './pages/Login'
import MyLearning from './pages/MyLearning'
import CourseDetail from './pages/CourseDetail'
import VideoWatch from './pages/VideoWatch'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/instructors" element={<Instructors />} />
        <Route path="/login" element={<Login />} />
        <Route path="/my-learning" element={<MyLearning />} />
        <Route path="/course/:courseId" element={<CourseDetail />} />
        <Route path="/watch/:courseId" element={<VideoWatch />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App