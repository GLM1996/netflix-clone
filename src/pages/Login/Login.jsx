import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate()
  const [isSignIn, setIsSignIn] = useState(false)

  return (
    <div className='min-h-screen flex items-center justify-center px-4 relative overflow-hidden'>
      {/* Fondo con overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/background_banner.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      </div>

      {/* Logo en esquina */}
      <div className="absolute top-6 left-8 z-20 cursor-pointer" onClick={() => navigate('/')}>
        <img
          src={logo}
          alt="Logo"
          className="h-8 md:h-10 w-auto"
        />
      </div>

      {/* Formulario */}
      <div className="relative z-10 w-full max-w-md bg-black/75 rounded-lg p-8 md:p-10 backdrop-blur-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
          {isSignIn ? 'Sign In' : 'Sign Up'}
        </h1>

        <form className="space-y-6">
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 bg-[#333] text-white rounded focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-gray-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 bg-[#333] text-white rounded focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-gray-400"
            />
            <input
              type="password"
              placeholder="Your Password"
              className="w-full px-4 py-3 bg-[#333] text-white rounded focus:outline-none focus:ring-2 focus:ring-red-600 placeholder:text-gray-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded transition duration-200"
          >
            {isSignIn ? 'Sign In' : 'Sign Up'}
          </button>

          <div className="flex items-center justify-between text-gray-300 text-sm">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 accent-red-600"
              />
              <label htmlFor="remember" className="cursor-pointer">
                Remember Me
              </label>
            </div>

            <a
              href="#"
              className="hover:text-white hover:underline transition"
            >
              Need Help?
            </a>
          </div>

          <div className="pt-4 border-t border-gray-700">
            <p className="text-gray-400 text-center">
              {isSignIn ? 'Already have an account? ' : 'Login here '}
              <a
                onClick={()=>setIsSignIn(!isSignIn)}                
                className="text-white hover:underline font-semibold"
              >
                {!isSignIn ? 'Sign In' : 'Sign Up'}
              </a>
            </p>
          </div>

          <div className="text-xs text-gray-500 text-center">
            <p>
              This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
              <a href="#" className="text-blue-400 hover:underline">
                Learn more.
              </a>
            </p>
          </div>
        </form>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()}  All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Login