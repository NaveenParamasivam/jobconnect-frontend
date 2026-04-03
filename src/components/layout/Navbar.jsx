import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useEffect, useRef, useState } from 'react'
import { Briefcase, ChevronDown, LogOut, LayoutDashboard, PlusCircle, FileText, Search, X } from 'lucide-react'
import clsx from 'clsx'

export default function Navbar() {
  const { user, logout, isEmployer, isJobSeeker } = useAuth()
  const navigate  = useNavigate()
  const location  = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef   = useRef(null)

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on click-outside
  useEffect(() => {
    const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false) }
    if (menuOpen) document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [menuOpen])

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  const handleLogout = () => { logout(); navigate('/login') }

  const NavLink = ({ to, children }) => {
    const active = location.pathname === to
    return (
      <Link to={to}
        className={clsx('relative text-sm font-medium px-1 py-0.5 transition-colors duration-150 group',
          active ? 'text-brand-600' : 'text-slate-600 hover:text-slate-900')}>
        {children}
        <span className={clsx(
          'absolute -bottom-1 left-0 h-0.5 bg-brand-500 rounded-full transition-all duration-250',
          active ? 'w-full' : 'w-0 group-hover:w-full'
        )} />
      </Link>
    )
  }

  return (
    <nav className={clsx(
      'sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b transition-all duration-200',
      scrolled ? 'border-slate-200 shadow-sm' : 'border-slate-200/50'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className={clsx(
              'w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center',
              'shadow-sm group-hover:shadow-glow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3'
            )}>
              <Briefcase className="h-4 w-4 text-white" />
            </div>
            <span className="font-display font-semibold text-xl tracking-tight text-slate-900">
              Job<span className="text-brand-500">Connect</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/jobs">Browse Jobs</NavLink>
            {isEmployer  && <NavLink to="/employer/dashboard">Dashboard</NavLink>}
            {isEmployer  && <NavLink to="/employer/jobs/new">Post a Job</NavLink>}
            {isJobSeeker && <NavLink to="/seeker/applications">My Applications</NavLink>}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {!user ? (
              <>
                <Link to="/login"    className="btn-ghost text-sm">Sign in</Link>
                <Link to="/register" className="btn-primary text-sm">Get started →</Link>
              </>
            ) : (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen(o => !o)}
                  aria-expanded={menuOpen}
                  className={clsx(
                    'flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-xl transition-all duration-150',
                    menuOpen ? 'bg-slate-100' : 'hover:bg-slate-100'
                  )}>
                  {/* Avatar */}
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                    {user.fullName?.[0]?.toUpperCase()}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-slate-800 leading-none">{user.fullName?.split(' ')[0]}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{user.role === 'EMPLOYER' ? 'Employer' : 'Job Seeker'}</p>
                  </div>
                  <ChevronDown className={clsx('h-3.5 w-3.5 text-slate-400 transition-transform duration-200', menuOpen && 'rotate-180')} />
                </button>

                {/* Dropdown */}
                {menuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 animate-[slideDown_0.18s_ease]">
                    {/* User info */}
                    <div className="px-4 py-2.5 border-b border-slate-100 mb-1">
                      <p className="text-sm font-medium text-slate-800">{user.fullName}</p>
                      <p className="text-xs text-slate-400 mt-0.5 truncate">{user.email}</p>
                    </div>

                    {isEmployer && (
                      <>
                        <MenuItem icon={LayoutDashboard} label="Dashboard"     to="/employer/dashboard" />
                        <MenuItem icon={PlusCircle}      label="Post a Job"    to="/employer/jobs/new" />
                      </>
                    )}
                    {isJobSeeker && (
                      <MenuItem icon={FileText} label="My Applications" to="/seeker/applications" />
                    )}
                    <MenuItem icon={Search} label="Browse Jobs" to="/jobs" />

                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors rounded-lg mx-1" style={{width:'calc(100% - 8px)'}}>
                        <LogOut className="h-4 w-4" />Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  )
}

function MenuItem({ icon: Icon, label, to }) {
  return (
    <Link to={to}
      className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors rounded-lg mx-1"
      style={{width:'calc(100% - 8px)'}}>
      <Icon className="h-4 w-4 text-slate-400" />{label}
    </Link>
  )
}
