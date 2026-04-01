import React, { useState } from 'react'
import {Mail, Lock} from "lucide-react"

export const Login = ({handleLogin}) => {

    const [email,setEmail] = useState('')
    const [password, setPassword] = useState('')


    const submitHandler = (e) =>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("");
        setPassword("");
        
    }

 return (
  <div className="relative flex min-h-screen w-full items-center justify-center bg-[#0f0f0f] overflow-hidden px-4">

    {/* Background Blur Gradient */}
    <div className="absolute w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-sky-500/20 rounded-full blur-[120px] top-[-100px] left-[-100px]" />
    <div className="absolute w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] bg-purple-500/20 rounded-full blur-[120px] bottom-[-100px] right-[-100px]" />

    {/* Glass Card */}
    <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl rounded-2xl 
                    w-full max-w-md px-6 sm:px-12 py-8 sm:py-14">

      <h2 className="text-2xl sm:text-3xl font-semibold text-center text-white mb-6 sm:mb-8">
        Welcome Back
      </h2>

      <form onSubmit={submitHandler} className="flex flex-col gap-4 sm:gap-5">
        
        {/* Email */}
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            placeholder="Enter your email"
            className="w-full bg-white/5 text-white pl-12 pr-4 py-3 rounded-lg 
                       border border-white/10 outline-none
                       focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            type="password"
            placeholder="Enter password"
            className="w-full bg-white/5 text-white pl-12 pr-4 py-3 rounded-lg 
                       border border-white/10 outline-none
                       focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30"
          />
        </div>

        <button className="mt-3 bg-linear-to-r from-sky-500 to-purple-600 
                           hover:from-sky-600 hover:to-purple-700
                           text-white py-3 rounded-lg text-base sm:text-lg font-medium
                           transition-all duration-300 active:scale-95">
          Log In
        </button>
      </form>
    </div>
  </div>
)
}
