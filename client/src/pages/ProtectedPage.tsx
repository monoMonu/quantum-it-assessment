import { useEffect, useState } from 'react'
import { API_BASE } from '../lib/api'

const ProtectedPage = () => {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      window.history.pushState({}, '', '/')
      window.dispatchEvent(new PopStateEvent('popstate'))
      return
    }

    fetch(`${API_BASE}/auth`, {
      headers: {
        Authorization: `Bearer ${token}`
      },
      credentials: 'include'
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Status ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setUser(data.data)
      })
      .catch(() => {
        localStorage.removeItem('token')
        window.history.pushState({}, '', '/')
        window.dispatchEvent(new PopStateEvent('popstate'))
      })
      .finally(() => setLoading(false))
  }, [])

  const handleLogout = async () => {
    const token = localStorage.getItem('token')
    await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      credentials: 'include'
    })
    localStorage.removeItem('token')
    window.history.pushState({}, '', '/')
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">Protected Page</h2>
      {user ? (
        <div>
          <p className="mb-2">Welcome, {user.name}</p>
          <p className="mb-4">Email: {user.email}</p>
          <button onClick={handleLogout} className="px-4 py-2 bg-blue-500 text-white rounded">Logout</button>
        </div>
      ) : (
        <div>Not authorized</div>
      )}
    </div>
  )
}

export default ProtectedPage
