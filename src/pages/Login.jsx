import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="bg-gray-50">
      <main className="min-h-screen flex items-center justify-center p-4">
        <div className="flex flex-col md:flex-row w-full max-w-6xl min-h-[800px] bg-white rounded-xl overflow-hidden shadow-xl">

          {/* Left Side - Branding */}
          <div className="hidden md:flex relative w-1/2 flex-col justify-between p-12 overflow-hidden bg-blue-600">
            <div className="relative z-10">
              <span className="text-3xl font-black text-white">Scholarly</span>
            </div>
            <div className="relative z-10 max-w-md">
              <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">Master your digital craft.</h1>
              <p className="text-lg text-blue-100 leading-relaxed">
                Join a community of artisans and thinkers in a space designed for deep, uninterrupted learning.
              </p>
            </div>
            <div className="relative z-10 flex items-center gap-4 bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10">
              <div className="text-sm text-white">
                <p className="font-bold">4.9/5 from 2,000+ Students</p>
                <p className="opacity-70">Highly rated for curriculum depth.</p>
              </div>
            </div>
          </div>

          {/* Right Side - Forms */}
          <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-16">
            <div className="w-full max-w-sm">
              {/* Toggle */}
              <div className="flex p-1 bg-gray-100 rounded-full mb-10 w-fit mx-auto">
                <button
                  className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all ${isLogin ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </button>
                <button
                  className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all ${!isLogin ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}
                  onClick={() => setIsLogin(false)}
                >
                  Sign Up
                </button>
              </div>

              {/* Header */}
              <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                <p className="text-gray-500">{isLogin ? 'Please enter your details.' : 'Join thousands of learners today.'}</p>
              </div>

              {/* Form */}
              <div className="space-y-6">
                {!isLogin && (
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                    <input className="w-full px-5 py-4 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John Doe" type="text" />
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                  <input className="w-full px-5 py-4 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="name@company.com" type="email" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Password</label>
                    {isLogin && <a href="#" className="text-xs font-bold text-blue-600">Forgot?</a>}
                  </div>
                  <div className="relative">
                    <input
                      className="w-full px-5 py-4 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="••••••••"
                      type={showPassword ? 'text' : 'password'}
                    />
                    <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" onClick={() => setShowPassword(!showPassword)}>
                      👁
                    </button>
                  </div>
                </div>

                <button
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all"
                  onClick={() => navigate('/my-learning')}
                >
                  {isLogin ? 'Sign In to Scholarly' : 'Create Account'}
                </button>
              </div>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-4 text-gray-400 font-bold tracking-widest">Or continue with</span>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 py-3.5 px-4 bg-gray-100 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all">
                  Google
                </button>
                <button className="flex items-center justify-center gap-3 py-3.5 px-4 bg-gray-100 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all">
                  Facebook
                </button>
              </div>

              <p className="mt-8 text-center text-sm text-gray-500">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button className="font-bold text-blue-600" onClick={() => setIsLogin(!isLogin)}>
                  {isLogin ? 'Create an Atelier' : 'Sign In'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}