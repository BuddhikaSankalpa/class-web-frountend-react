import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t py-20">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="space-y-6">
          <span className="font-bold text-2xl text-slate-900 block">Scholarly</span>
          <p className="text-slate-500 max-w-sm leading-relaxed">
            The intellectual atelier for digital mastery. We curate world-class instruction for the next generation of creative technologists.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-slate-900 font-bold mb-2">Platform</h4>
            <Link to="/" className="text-slate-500 hover:text-blue-600 transition-all">About Us</Link>
            <Link to="/courses" className="text-slate-500 hover:text-blue-600 transition-all">Course Catalog</Link>
            <Link to="/instructors" className="text-slate-500 hover:text-blue-600 transition-all">Instructors</Link>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-widest text-slate-900 font-bold mb-2">Support</h4>
            <a href="#" className="text-slate-500 hover:text-blue-600 transition-all">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-blue-600 transition-all">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-blue-600 transition-all">Contact Support</a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-slate-200 text-center">
        <p className="text-xs uppercase tracking-widest text-slate-400">© 2024 Scholarly Atelier. Cultivating Digital Craft.</p>
      </div>
    </footer>
  )
}