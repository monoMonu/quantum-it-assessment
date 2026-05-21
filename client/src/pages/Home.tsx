import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { API_BASE } from '../lib/api'

const Home = () => {
  const [user, setUser] = useState<any>(null)
  const navigate = useNavigate()
  const tableRows = [
    { id: 1, name: 'Michael Holz', date: '04/10/2013', role: 'Admin', status: 'Active', avatar: 'https://i.pravatar.cc/40?img=12' },
    { id: 2, name: 'Paula Wilson', date: '05/08/2014', role: 'Publisher', status: 'Active', avatar: 'https://i.pravatar.cc/40?img=32' },
    { id: 3, name: 'Antonio Moreno', date: '11/05/2015', role: 'Publisher', status: 'Suspended', avatar: 'https://i.pravatar.cc/40?img=56' },
    { id: 4, name: 'Mary Saveley', date: '06/09/2016', role: 'Reviewer', status: 'Active', avatar: 'https://i.pravatar.cc/40?img=47' },
    { id: 5, name: 'Martin Sommer', date: '12/08/2017', role: 'Moderator', status: 'Inactive', avatar: 'https://i.pravatar.cc/40?img=14' },
  ]

  useEffect(() => {
    const user = localStorage.getItem('user');
    if(!user) navigate('/auth');
    setUser(JSON.parse(user as string));
  }, [])

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      })
    } finally {
      navigate('/auth/signin', { replace: true })
    }
  }

  const statusClasses: Record<string, string> = {
    Active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Suspended: 'bg-rose-100 text-rose-700 border-rose-200',
    Inactive: 'bg-amber-100 text-amber-700 border-amber-200',
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.35em] text-slate-400">Protected Page</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900">User Details</h2>
              {user ? (
                <div className="mt-4 space-y-1 text-slate-600">
                  <p className="mb-2">Welcome, {user.name}</p>
                  <p className="mb-4">Email: {user.email}</p>
                </div>
              ) : (
                <div className='text-red-300'>Not authorized</div>
              )}
            </div>

            <button onClick={handleLogout} className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700">
              Logout
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-6 py-4">
            <h3 className="text-lg font-semibold text-slate-900">Team Members</h3>
            <p className="mt-1 text-sm text-slate-500">Dummy data rendered on the home screen.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50/80 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">#</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Date Created</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 bg-white">
                {tableRows.map((row) => (
                  <tr key={row.id} className="transition hover:bg-slate-50/80">
                    <td className="px-6 py-5 text-sm font-medium text-slate-500">{row.id}</td>

                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <img src={row.avatar} alt={row.name} className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-sm" />
                        <span className="text-sm font-semibold text-slate-900">{row.name}</span>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-sm text-slate-600">{row.date}</td>

                    <td className="px-6 py-5 text-sm text-slate-600">{row.role}</td>

                    <td className="px-6 py-5">
                      <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${statusClasses[row.status]}`}>
                        <span className={`h-2 w-2 rounded-full ${row.status === 'Active' ? 'bg-emerald-500' : row.status === 'Suspended' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                        {row.status}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex justify-end gap-3">
                        <button className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-600 transition hover:bg-sky-200" aria-label={`Edit ${row.name}`}>
                          ⚙
                        </button>
                        <button className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-rose-100 text-rose-600 transition hover:bg-rose-200" aria-label={`Delete ${row.name}`}>
                          ×
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
