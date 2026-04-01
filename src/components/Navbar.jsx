import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-xl flex justify-between items-center px-8 h-20">
      <div className="flex items-center gap-12">
        <Link to="/" className="text-2xl font-black text-blue-700">Scholarly</Link>
        <div className="hidden md:flex gap-8 items-center">
          <Link to="/courses" className="text-slate-600 hover:text-blue-600 font-bold text-lg transition-all">Categories</Link>
          <Link to="/my-learning" className="text-slate-600 hover:text-blue-600 font-bold text-lg transition-all">My Learning</Link>
          <Link to="/instructors" className="text-slate-600 hover:text-blue-600 font-bold text-lg transition-all">Instructors</Link>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center bg-gray-100 px-4 py-2 rounded-full">
          <input className="bg-transparent border-none outline-none text-sm w-48" placeholder="What do you want to learn?" type="text" />
        </div>
        <div className="flex items-center gap-4">
          <button className="text-slate-600 hover:text-blue-600 font-bold" onClick={() => navigate('/login')}>Login</button>
          <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:shadow-lg transition-all" onClick={() => navigate('/login')}>Sign Up</button>
        </div>
      </div>
    </nav>
  )
}