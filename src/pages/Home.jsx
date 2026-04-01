import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              <span className="text-sm font-bold tracking-wide uppercase">Join 10,000+ Students Worldwide</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold leading-tight mb-8 text-gray-900">
              Learn New <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">Skills</span> Online.
            </h1>
            <p className="text-xl text-gray-500 mb-10 leading-relaxed max-w-xl">
              Experience a curated digital atelier where mastery is the standard. Elevate your craft through high-fidelity instruction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white rounded-2xl shadow-xl max-w-lg">
              <div className="flex-grow flex items-center px-4 gap-3">
                <input className="w-full border-none outline-none text-gray-900" placeholder="What would you like to master?" type="text" />
              </div>
              <button
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-md transition-all"
                onClick={() => navigate('/courses')}
              >
                Explore Courses
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                alt="Education Workspace"
                className="w-full h-[550px] object-cover"
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="bg-gray-100 py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Curated Mastery Programs</h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                Precision-engineered paths designed to bridge the gap between amateur and industry authority.
              </p>
            </div>
            <button
              className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-xl shadow-sm border hover:border-blue-300 transition-all font-bold text-blue-600"
              onClick={() => navigate('/courses')}
            >
              Explore Full Catalog →
            </button>
          </div>

          {/* Course Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "UI/UX Design Masterclass", instructor: "Alex Sterling", price: "$89.99", badge: "Bestseller" },
              { title: "Complete Web Development", instructor: "Sarah Chen", price: "$89.99", badge: "Architecture" },
              { title: "Advanced Data Mastery", instructor: "Dr. Julian Thorne", price: "$89.99", badge: "New Release" },
            ].map((course, i) => (
              <div
                key={i}
                className="group bg-white rounded-3xl p-4 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col cursor-pointer"
                onClick={() => navigate('/course/course101')}
              >
                <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6 bg-gray-200">
                  <span className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-black uppercase">{course.badge}</span>
                </div>
                <div className="px-4 pb-4 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{course.title}</h3>
                  <p className="text-gray-500 text-sm mb-6">{course.instructor}</p>
                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                    <span className="text-2xl font-black text-gray-900">{course.price}</span>
                    <button className="bg-blue-600 text-white rounded-xl px-6 py-3 font-bold text-sm hover:scale-105 transition-all">
                      Buy Course
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-4xl font-extrabold text-white mb-6">Join a community of digital craftsmen.</h3>
                <p className="text-blue-100 text-xl leading-relaxed mb-8">
                  From Silicon Valley to London, our students are defining the future of the digital economy.
                </p>
                <div className="flex items-center gap-8">
                  {[["10K+", "Students"], ["4.9/5", "Rating"], ["95%", "Hire Rate"]].map(([val, label]) => (
                    <div key={label}>
                      <p className="text-4xl font-black text-white">{val}</p>
                      <p className="text-blue-200 text-sm uppercase tracking-widest">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}