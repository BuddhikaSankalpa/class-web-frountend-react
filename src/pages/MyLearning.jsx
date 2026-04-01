import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'

const myCourses = [
  { id: 1, title: "UI/UX Mastery: From Wireframes to High-Fidelity Craft", category: "UX Design", progress: 25, lessons: "12 of 48" },
  { id: 2, title: "Advanced React Patterns & System Architecture", category: "Development", progress: 88, lessons: "28 of 32" },
  { id: 3, title: "Digital Product Strategy: From Vision to Launch", category: "Strategy", progress: 26, lessons: "4 of 15" },
]

export default function MyLearning() {
  const navigate = useNavigate()

  return (
    <div className="bg-gray-50">
      <Navbar />

      <div className="flex min-h-screen pt-20">
        {/* Sidebar */}
        <aside className="hidden lg:flex h-[calc(100vh-5rem)] w-80 sticky top-20 flex-col gap-2 p-4 bg-slate-50 border-r border-gray-200">
          <div className="p-4 mb-4 bg-white rounded-xl shadow-sm">
            <div className="flex items-center gap-4 mb-3">
              <div className="h-12 w-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">A</div>
              <div>
                <h3 className="font-bold text-sm text-gray-900">Alex Johnson</h3>
                <p className="text-xs text-gray-500">Level 4 Scholar</p>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-gray-400 uppercase">
                <span>Course Credits</span><span>12/48</span>
              </div>
              <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-1/4 rounded-full"></div>
              </div>
            </div>
          </div>

          <nav className="flex flex-col gap-1">
            {[
              { icon: "▶", label: "My Learning", active: true },
              { icon: "♥", label: "Wishlist", active: false },
              { icon: "✓", label: "Certificates", active: false },
              { icon: "⚙", label: "Settings", active: false },
            ].map(item => (
              <a key={item.label} href="#" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${item.active ? 'bg-white text-blue-700 shadow-sm font-bold' : 'text-gray-500 hover:bg-blue-50'}`}>
                <span>{item.icon}</span>{item.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto p-4">
            <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-sm shadow-lg">
              Resume Lesson
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 md:p-12">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Welcome back, Alex.</h1>
            <p className="text-gray-500 text-lg max-w-2xl leading-relaxed">You've completed 2 lessons this week. You're on a 5-day learning streak!</p>
          </header>

          {/* Courses */}
          <section>
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">My Courses</h2>
              <a href="#" className="text-blue-600 font-bold text-sm hover:underline">View All</a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {myCourses.map(course => (
                <div
                  key={course.id}
                  className="group bg-white rounded-xl overflow-hidden shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
                  onClick={() => navigate('/watch/course101')}
                >
                  <div className="relative aspect-video bg-gray-200">
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white text-blue-600 px-4 py-2 rounded-full font-bold text-sm">Continue Learning</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold uppercase text-blue-600 bg-blue-50 px-2 py-1 rounded">{course.category}</span>
                      <span className="text-xs text-gray-500">{course.lessons} lessons</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors leading-snug">{course.title}</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-xs font-bold text-gray-400">
                        <span>Progress</span><span>{course.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full" style={{ width: `${course.progress}%` }}></div>
                      </div>
                      <button className="w-full mt-4 py-3 bg-gray-100 text-gray-900 font-bold rounded-xl text-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                        Continue Learning
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  )
}