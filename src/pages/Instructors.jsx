import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const instructors = [
  { name: "Marcus Thorne", role: "Senior Design Lead", rating: "4.9", students: "12,400+", courses: 14, bio: "Pioneering minimalist interface architectures for over a decade." },
  { name: "Sarah Chen", role: "Full Stack Architect", rating: "5.0", students: "8,200+", courses: 9, bio: "Specializing in high-performance cloud ecosystems and scalable React architectures." },
  { name: "David Vance", role: "Lead Data Analyst", rating: "4.8", students: "15,000+", courses: 21, bio: "Expert in transforming raw noise into strategic clarity." },
  { name: "Elena Rodriguez", role: "Product Strategist", rating: "4.9", students: "6,500+", courses: 5, bio: "From stealth startups to FAANG giants, Elena teaches the framework of building products." },
  { name: "Julian Voss", role: "Cybersecurity Specialist", rating: "4.7", students: "11,000+", courses: 12, bio: "Securing the future one node at a time. Julian provides a deep dive into ethical hacking." },
  { name: "Aria Matsumoto", role: "Machine Learning Engineer", rating: "5.0", students: "9,800+", courses: 7, bio: "Specializing in Neural Networks and generative AI." },
]

export default function Instructors() {
  return (
    <div className="bg-gray-50">
      <Navbar />

      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 mb-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-12 md:p-20 text-white shadow-xl">
            <div className="max-w-2xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm font-semibold tracking-wider mb-6">THE ATELIER MENTORS</span>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">Guided by the world's most refined masters.</h1>
              <p className="text-lg text-blue-100 leading-relaxed">Our Faculty of Experts aren't just teachers — they are practitioners at the pinnacle of their craft.</p>
            </div>
          </div>
        </section>

        {/* Search & Filter */}
        <section className="max-w-7xl mx-auto px-6 mb-12">
          <div className="bg-gray-100 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full md:flex-1">
              <input className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border-none outline-none focus:ring-2 focus:ring-blue-500" placeholder="Search mentors by name or expertise..." type="text" />
            </div>
            <div className="flex gap-2">
              {["All Specialties", "Design", "Development", "Analysis"].map((filter, i) => (
                <button key={filter} className={`px-6 py-3 rounded-xl font-semibold whitespace-nowrap ${i === 0 ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-200 transition-all'}`}>
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Instructors Grid */}
        <section className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {instructors.map((instructor, i) => (
              <div key={i} className="group bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="aspect-square rounded-xl overflow-hidden mb-6 bg-gray-200"></div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{instructor.name}</h3>
                    <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-0.5 rounded">⭐ {instructor.rating}</span>
                  </div>
                  <p className="text-blue-600 font-semibold text-sm mb-4">{instructor.role}</p>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{instructor.bio}</p>
                  <div className="flex items-center gap-4 py-4 border-t border-gray-100">
                    <div>
                      <span className="text-xs font-bold text-gray-400 uppercase">Students</span>
                      <p className="font-bold text-gray-900">{instructor.students}</p>
                    </div>
                    <div className="h-8 w-px bg-gray-200"></div>
                    <div>
                      <span className="text-xs font-bold text-gray-400 uppercase">Courses</span>
                      <p className="font-bold text-gray-900">{instructor.courses}</p>
                    </div>
                  </div>
                </div>
                <button className="w-full py-3 bg-gray-100 text-gray-900 font-semibold rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                  View Courses
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}