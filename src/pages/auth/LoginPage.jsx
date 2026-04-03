import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Mail, ArrowRight, Briefcase, Sparkles } from 'lucide-react'
import { login as loginApi } from '../../api/auth'
import { useAuth } from '../../context/AuthContext'
import { Input, PasswordInput } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import clsx from 'clsx'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [form,      setForm]      = useState({ email: '', password: '' })
  const [loading,   setLoading]   = useState(false)
  const [mounted,   setMounted]   = useState(false)
  const [shakeForm, setShakeForm] = useState(false)

  useEffect(() => { setTimeout(() => setMounted(true), 50) }, [])

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await loginApi(form)
      login(res.data.data)
      toast.success('Welcome back! 👋', { description: `Signed in as ${res.data.data.email}` })
      navigate(res.data.data.role === 'EMPLOYER' ? '/employer/dashboard' : '/jobs')
    } catch (err) {
      // Shake form on error
      setShakeForm(true)
      setTimeout(() => setShakeForm(false), 600)
      toast.error('Sign in failed', { description: err.response?.data?.message || 'Please check your credentials' })
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-brand-50/30 to-slate-50 flex items-center justify-center p-6 relative overflow-hidden">

      {/* Background blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-200/20 blur-3xl pointer-events-none animate-[float_8s_ease-in-out_infinite]" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-brand-300/15 blur-3xl pointer-events-none animate-[float_10s_ease-in-out_infinite_2s]" />

      <div className={clsx('w-full max-w-[420px] transition-all duration-500',
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6')}>

        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-10 justify-center">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow-sm
            hover:scale-110 hover:rotate-3 transition-transform duration-300 cursor-default">
            <Briefcase className="h-5 w-5 text-white" />
          </div>
          <span className="font-display font-semibold text-2xl tracking-tight">
            Job<span className="text-brand-500">Connect</span>
          </span>
        </div>

        {/* Card with optional shake on error */}
        <div className={clsx('card p-8', shakeForm && 'animate-[wiggle_0.3s_ease]')}
          style={shakeForm ? { animation: 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both' } : {}}>

          <div className="mb-7">
            <h1 className="font-display text-2xl font-semibold text-slate-900">Welcome back</h1>
            <p className="text-slate-500 mt-1.5 text-sm">Sign in to continue your journey</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email address"
              icon={Mail}
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={set('email')}
              required
            />
            <PasswordInput
              label="Password"
              placeholder="Your password"
              value={form.password}
              onChange={set('password')}
              required
            />

            <Button type="submit" loading={loading} className="w-full mt-2 group">
              <span>Sign in</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-150" />
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-sm text-slate-500 text-center">
              No account yet?{' '}
              <Link to="/register"
                className="text-brand-600 font-semibold hover:text-brand-700 underline underline-offset-2 decoration-brand-300 hover:decoration-brand-500 transition-all">
                Create one free
              </Link>
            </p>
          </div>
        </div>

        {/* Subtle footer tip */}
        <p className="text-center text-xs text-slate-400 mt-5 flex items-center justify-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-brand-300" />
          Your data is encrypted and secure
        </p>
      </div>

      {/* Shake keyframe injected inline for error feedback */}
      <style>{`
        @keyframes shake {
          10%,90% { transform: translateX(-1px); }
          20%,80% { transform: translateX(2px); }
          30%,50%,70% { transform: translateX(-3px); }
          40%,60% { transform: translateX(3px); }
        }
      `}</style>
    </div>
  )
}
