import { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router'
import { API_BASE } from '../lib/api'

const ProtectedLayout = () => {
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${API_BASE}/auth`, {
          credentials: 'include'
        })

        if (res.status === 401) {
          navigate('/auth/signin', { replace: true })
          return
        }

        if (!res.ok) {
          throw new Error(`Status ${res.status}`)
        }
        const data = await res.json();
        localStorage.setItem('user', JSON.stringify(data.data))
      } catch {
        navigate('/auth/signin', { replace: true })
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [navigate])

  if (loading) return <div>Loading...</div>

  return (
    <div className='min-h-screen'>
      <Outlet />
    </div>
  )
}

export default ProtectedLayout
