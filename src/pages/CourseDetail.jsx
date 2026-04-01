import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'

export default function CourseDetail() {
  const navigate = useNavigate()

  return (
    <div className="bg-gray-50">
      <Navbar />

      <main className="pt-24 pb-20 px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Content */}
        <div className="lg:col-span-8 space-y-12">
          {/* Header */}
          <section className="space-y-4">
            <nav className="flex gap-2 text-sm text-gray-500">
              <a href="#" className="hover:text-blue-600">Course Catalog</a>
              <span>/</span>
              <a href="#" className="hover:text-blue-600">Design</a>
              <span>/</span>
              <span className="text-gray-900">UI/UX Mastery</span>
            </nav>
            <h1 className="text-5xl font-extrabold tracking-tight leading-tight text-gray-900">
              UI/UX Mastery: From Foundations to Advanced Systems
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed">
              Master the art of high-fidelity prototyping, design systems, and user psychology.
            </p>
            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-full">
                <span className="font-bold text-orange-600">⭐ 4.9</span>
                <span className="text-xs text-orange-500 ml-1">(2.4k ratings)</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <span className="text-sm font-medium">👥 12,450 students enrolled</span>
              </div>
            </div>
          </section>

          {/* Video Preview */}
          <section className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl group cursor-pointer bg-gray-900">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30 shadow-2xl group-hover:scale-110 transition-transform">
                <span className="text-white text-4xl">▶</span>
              </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 flex justify-between items-center">
              <span className="text-white font-bold uppercase text-xs">Preview this course</span>
              <span className="text-white text-sm">2:45 min</span>
            </div>
          </section>

          {/* What you'll learn */}
          <section className="bg-gray-100 p-8 rounded-3xl space-y-6">
            <h2 className="text-2xl font-bold">What you'll learn</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Build scalable design systems from scratch.",
                "Master the psychology of user behavior.",
                "Advanced Figma techniques.",
                "Professional-grade accessibility audits.",
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-blue-600">✓</span>
                  <p className="text-gray-500 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Course Content */}
          <section className="space-y-6">
            <div className="flex justify-between items-end">
              <h2 className="text-2xl font-bold">Course Content</h2>
              <span className="text-sm text-gray-500">48 lessons • 12h 45m</span>
            </div>
            <div className="space-y-4">
              {["Introduction to the Atelier", "Foundations of Digital Craft", "Advanced Systems Design"].map((section, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden">
                  <div className="p-6 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors">
                    <h3 className="font-bold">{section}</h3>
                    <span className="text-xs text-gray-500 uppercase">{4 + i * 6} lessons</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
              <div className="space-y-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black">$89.99</span>
                  <span className="text-gray-400 line-through text-lg">$149.99</span>
                  <span className="text-orange-600 font-bold text-sm bg-orange-50 px-2 py-1 rounded-lg ml-auto">40% OFF</span>
                </div>
                <div className="space-y-3">
                  <button
                    className="w-full py-4 bg-blue-600 text-white font-extrabold rounded-2xl text-lg hover:scale-[0.98] transition-all shadow-lg"
                    onClick={() => navigate('/watch/course101')}
                  >
                    Buy Now
                  </button>
                  <button className="w-full py-4 bg-gray-100 text-gray-900 font-bold rounded-2xl hover:bg-gray-200 transition-all">
                    Add to Cart
                  </button>
                </div>
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <p className="font-bold text-sm uppercase tracking-widest text-gray-400">This course includes:</p>
                  <ul className="space-y-3">
                    {["12.5 hours on-demand video", "42 downloadable resources", "Access on mobile and TV", "Certificate of completion"].map(item => (
                      <li key={item} className="flex items-center gap-3 text-sm font-medium text-gray-700">
                        <span className="text-blue-600">✓</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <Footer />
    </div>
  )
}