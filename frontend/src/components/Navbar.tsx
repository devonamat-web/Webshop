import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Navbar() {
  const { pathname } = useLocation()
  const { user, loading } = useAuth()

  const link = (to: string, label: string) => (
    <Link
      to={to}
      className={`text-sm font-medium transition-colors ${
        pathname === to ? 'text-indigo-600' : 'text-gray-600 hover:text-gray-900'
      }`}
    >
      {label}
    </Link>
  )

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
    window.location.href = '/'
  }

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-6">
        <Link to="/" className="font-bold text-indigo-600 text-lg tracking-tight">
          MyShop
        </Link>

        <nav className="flex gap-6">
          {link('/', 'Home')}
          {link('/products', 'Products')}
          {link('/about', 'About Us')}
        </nav>

        <div className="flex items-center gap-3 text-sm">
          {!loading && (
            user ? (
              <>
                {user.avatarUrl && (
                  <img src={user.avatarUrl} alt={user.name} className="w-7 h-7 rounded-full" />
                )}
                <span className="text-gray-700 font-medium hidden sm:inline">{user.name.split(' ')[0]}</span>
                <button onClick={logout} className="text-gray-500 hover:text-gray-800 transition-colors">
                  Sign out
                </button>
              </>
            ) : (
              <>
                {link('/login', 'Log in')}
                <Link
                  to="/signup"
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition-colors"
                >
                  Sign up
                </Link>
              </>
            )
          )}
        </div>
      </div>
    </header>
  )
}
