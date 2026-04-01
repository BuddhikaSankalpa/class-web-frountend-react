import Navbar from '../components/Navbar'
import { useState } from 'react'

const lessons = [
  { section: "Introduction", items: ["Welcome to the Atelier"] },
  { section: "Foundations", items: ["The Scholarly Perspective", "Design System Architecture"] },
  { section: "Advanced Mastery", items: ["Visual Tonal Layering", "Asymmetric Layout Patterns"] },
]

export default function VideoWatch() {
  const [activeLesson, setActiveLesson] = useState("The Scholarly Perspective")

  return (
    <div className="bg-gray-50">
      <Navbar />

      <div className="flex pt-20 h-screen overflow-hidden">
        {/* Sidebar - Lesson List */}
        <aside className="h-full w-80 bg-slate-50 flex flex-col gap-2 p-4 overflow-y-auto shrink-0 border-r border-gray-200">
          <div className="mb-6 px-2">
            <h2 className="text-sm font-medium uppercase tracking-widest text-gray-500">Course Progress</h2>
            <div className="mt-4 p-4 rounded-xl bg-white shadow-sm">
              <span className="text-sm font-bold text-blue-700">UI/UX Mastery</span>
              <p className="text-xs text-gray-500 mt-1">12 of 48 lessons complete</p>
              <div className="mt-3 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-1/4 rounded-full"></div>
              </div>
            </div>
          </div>

          <nav className="flex flex-col gap-1">
            {lessons.map((group, i) => (
              <div key={i}>
                <div className="px-2 py-2 text-xs font-bold uppercase tracking-widest text-gray-400 mt-2">{group.section}</div>
                {group.items.map(lesson => (
                  <button
                    key={lesson}
                    onClick={() => setActiveLesson(lesson)}
                    className={`w-full flex items-center gap-3 p-3 text-sm rounded-r-xl transition-all text-left ${
                      activeLesson === lesson
                        ? 'bg-white text-blue-700 shadow-sm font-bold'
                        : 'font-medium text-gray-500 hover:bg-blue-50'
                    }`}
                  >
                    <span>▶</span>
                    <span className="truncate">{lesson}</span>
                    {activeLesson === lesson && (
                      <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Playing</span>
                    )}
                  </button>
                ))}
              </div>
            ))}
          </nav>

          <button className="mt-auto mx-2 py-4 px-6 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-lg hover:scale-[0.98] transition-all">
            Resume Lesson
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-6xl mx-auto p-8">
            {/* Video Player */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-900 shadow-2xl group">
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:scale-110 transition-transform">
                  <span className="text-5xl">▶</span>
                </button>
              </div>
              {/* Video Controls */}
              <div className="absolute bottom-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent flex items-center gap-6 text-white">
                <span className="cursor-pointer">⏸</span>
                <div className="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 w-1/3 rounded-full"></div>
                </div>
                <span className="text-xs">14:22 / 42:00</span>
                <span className="cursor-pointer">🔊</span>
                <span className="cursor-pointer">⛶</span>
              </div>
            </div>

            {/* Lesson Header */}
            <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{activeLesson}</h1>
                <p className="text-gray-500 mt-2">Foundations • Module 2 • Lesson 4</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-6 py-2.5 rounded-xl text-gray-600 font-bold text-sm hover:bg-gray-200 transition-all flex items-center gap-2">
                  ← Previous
                </button>
                <button className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-md hover:scale-95 transition-all flex items-center gap-2">
                  Next Lesson →
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-12">
              <div className="flex gap-8 border-b border-gray-200">
                {["Notes", "Q&A (24)", "Resources"].map((tab, i) => (
                  <button key={tab} className={`pb-4 border-b-2 font-bold text-sm ${i === 0 ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-700'}`}>
                    {tab}
                  </button>
                ))}
              </div>
              <div className="py-8">
                <div className="p-6 bg-white rounded-xl shadow-sm">
                  <h3 className="font-bold text-lg mb-3">Key Concept: Tonal Layering</h3>
                  <p className="text-gray-500 leading-relaxed text-sm">
                    Instead of using rigid borders, Scholarly relies on background value shifts. This mimics the physical layering of materials and creates a more sophisticated, "quiet" interface.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500">Architecture</span>
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500">Theory</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}