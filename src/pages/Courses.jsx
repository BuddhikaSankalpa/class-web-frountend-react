import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'

const courses = [
  { id: 1, title: "Advanced React Patterns for Senior Architects", category: "Development", price: "$129.99", rating: "4.9", reviews: "12,450", hours: "24" },
  { id: 2, title: "The Psychology of Interaction Design", category: "Design", price: "$84.99", rating: "4.7", reviews: "8,920", hours: "15.5" },
  { id: 3, title: "Venture Capital & Tech Financing", category: "Business", price: "$199.99", rating: "4.8", reviews: "4,105", hours: "32" },
  { id: 4, title: "Branding Foundations for Creatives", category: "Design", price: "$59.99", rating: "4.6", reviews: "2,340", hours: "10" },
  { id: 5, title: "Data Science for Marketing Strategy", category: "Development", price: "$145.00", rating: "4.9", reviews: "6,780", hours: "28" },
  { id: 6, title: "Full-Stack Development with Go", category: "Development", price: "$110.00", rating: "4.8", reviews: "1,850", hours: "40" },
]

export default function Courses() {
  const navigate = useNavigate()

  return (
    <div className="bg-gray-50">
      <Navbar />

      <main className="pt-32 pb-20 max-w-7xl mx-auto px-8">
        {/* Header */}
        <header className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 p-8 md:p-12 mb-12">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-4">Course Catalog</h1>
            <p className="text-gray-500 text-lg leading-relaxed">Explore our curated selection of masterclasses led by industry pioneers.</p>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-32 space-y-10">
              {/* Categories */}
              <section>
                <h3 className="font-bold text-lg mb-6 text-gray-900">Categories</h3>
                <div className="flex flex-col gap-4">
                  {["Development", "Design", "Business"].map(cat => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-5 h-5 rounded text-blue-600" />
                      <span className="text-sm font-medium text-gray-600">{cat}</span>
                    </label>
                  ))}
                </div>
              </section>

              {/* Price */}
              <section>
                <h3 className="font-bold text-lg mb-6 text-gray-900">Price</h3>
                <div className="flex flex-col gap-4">
                  {["All Prices", "Paid", "Free"].map(price => (
                    <label key={price} className="flex items-center gap-3 cursor-pointer">
                      <input type="radio" name="price" className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-medium text-gray-600">{price}</span>
                    </label>
                  ))}
                </div>
              </section>

              {/* Level */}
              <section>
                <h3 className="font-bold text-lg mb-6 text-gray-900">Skill Level</h3>
                <div className="flex flex-col gap-4">
                  {["Beginner", "Intermediate", "Expert"].map(level => (
                    <label key={level} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-5 h-5 rounded text-blue-600" />
                      <span className="text-sm font-medium text-gray-600">{level}</span>
                    </label>
                  ))}
                </div>
              </section>
            </div>
          </aside>

          {/* Course Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-8 pb-4 border-b">
              <span className="text-gray-500 font-medium">{courses.length} results found</span>
              <select className="bg-gray-100 border-none rounded-xl text-sm font-bold px-4 py-2">
                <option>Most Popular</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {courses.map(course => (
                <div
                  key={course.id}
                  className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                  onClick={() => navigate('/course/course101')}
                >
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">{course.category}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{course.title}</h3>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-orange-600 font-bold">{course.rating}</span>
                      <span className="text-xs text-gray-500">({course.reviews} ratings)</span>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <span className="text-xl font-black text-gray-900">{course.price}</span>
                      <span className="text-xs font-bold text-gray-500">{course.hours} Hours</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-16 flex flex-col items-center">
              <button className="px-10 py-4 bg-gray-200 text-gray-900 font-bold rounded-xl hover:bg-gray-300 transition-all">
                Load More Courses
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}