import { useEffect, useState } from 'react'
import SignInForm from './pages/auth/signin/SignInForm'
import SignUpForm from './pages/auth/signup/SignUpForm'
import ProtectedPage from './pages/ProtectedPage'

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  if (path === '/auth/signup') return <SignUpForm />
  if (path === '/protected') return <ProtectedPage />
  return <SignInForm />
}

export default App
