import { useEffect } from "react"
import { Outlet, useLocation, useNavigate } from "react-router"
import { API_BASE } from "../../lib/api"

export const AuthLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${API_BASE}/auth`, {
          credentials: 'include'
        })

        console.log(res)

        if (res.ok) {
          navigate('/home', { replace: true })
          return
        }

        if(!(location.pathname=='/auth/signin' || location.pathname=='/auth/signup')) {
          navigate('/auth/signin', { replace: true });
          return;
        }
      } catch {
        navigate('/auth/signin', { replace: true })
      }
    }

    checkAuth()
  }, [location.pathname, navigate])

  return (
    <section
      className="min-h-screen bg-linear-to-b from-[#086461] to-[#3ef5ff] flex items-center justify-center"
    >
      <Outlet />
    </section>
  )
}
