import { useState } from 'react'
import { FaUser } from "react-icons/fa";
import { IoIosLock } from "react-icons/io";
import { API_BASE } from '../../../lib/api'
import { MdOutlineDateRange, MdOutlineEmail } from 'react-icons/md';

const SignUpForm = () => {
  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name, dob, email, password })
      })

      if (!res.ok) {
        const text = await res.text()
        let msg = `Signup failed: ${res.status}`
        try {
          const json = JSON.parse(text)
          msg = json.message || msg
        } catch (e) {
          if (text) msg = `${msg} ${text}`
        }
        setError(msg)
        return
      }

      const data = await res.json()
      if (data.token) localStorage.setItem('token', data.token)
      window.history.pushState({}, '', '/protected')
      window.dispatchEvent(new PopStateEvent('popstate'))
    } catch (err: any) {
      console.error(err)
      setError(err.message || 'Signup error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative max-w-100 w-full bg-[#162447] rounded-lg shadow-2xl px-8 pt-20 pb-8">
      
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#3ef5ff] text-[#162447] text-lg px-20 py-3 text-nowrap">
        SIGN UP
      </div>

      <div className="flex justify-center mb-8">
        <div className="w-24 h-24 rounded-full border-4 border-gray-400 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.118a7.5 7.5 0 0115 0A17.933 17.933 0 0112 21.75a17.933 17.933 0 01-7.5-1.632z" />
          </svg>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div className="flex items-center bg-gray-500/50 rounded-md px-4 py-3">
            <span className="border-r border-gray-400">
              <FaUser size={18} className="text-gray-400 mr-2.5" />
            </span>

            <input value={name} onChange={(e) => setName(e.target.value)} type="text" name="name" placeholder="full name" className="bg-transparent outline-none text-white placeholder-gray-400 w-full mb-1 pl-2.5" />
          </div>

          <div className="flex items-center bg-gray-500/50 rounded-md px-4 py-3">
            <span className="border-r border-gray-400">
              <MdOutlineDateRange size={20} className="text-gray-400 mr-2.5" />
            </span>

            <input value={dob} onChange={(e) => setDob(e.target.value)} type="date" name="dob" placeholder="date of birth" className="bg-transparent outline-none text-gray-400 placeholder-gray-400 w-full mb-1 pl-2.5" />
          </div>

          <div className="flex items-center bg-gray-500/50 rounded-md px-4 py-3">
            <span className="border-r border-gray-400">
              <MdOutlineEmail size={20} className="text-gray-400 mr-2.5" />
            </span>

            <input value={email} onChange={(e) => setEmail(e.target.value)} type="text" name="email" placeholder="email" className="bg-transparent outline-none text-white placeholder-gray-400 w-full mb-1 pl-2.5" />
          </div>

          <div className="flex items-center bg-gray-500/50 rounded-md px-4 py-3">
            <span className="border-r border-gray-400">
              <IoIosLock size={22} className="text-gray-400 -ml-1 mr-2.5" />
            </span>

            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" name="password" placeholder="password" className="bg-transparent outline-none text-white placeholder-gray-400 w-full mb-1 pl-2.5" />
          </div>
        </div>

        {error && (
          <div className="mt-3 text-sm text-red-400 bg-red-900/20 p-2 rounded">{error}</div>
        )}

        <button disabled={loading} type="submit" className="w-full bg-[#3ef5ff] disabled:opacity-60 hover:bg-cyan-200 transition-all text-[#162447] py-2.5 mt-5 rounded-md text-lg">{loading ? 'REGISTERING...' : 'REGISTER'}</button>
        <p className="text-gray-400 text-sm text-center mt-0.5">Have an account already? &nbsp;  <a href="/auth/signin" className="hover:underline text-[#3ef5ff]">Sign in</a></p>
      </form>
    </div>
  );
}

export default SignUpForm