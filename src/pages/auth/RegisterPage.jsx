import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Mail, User, Phone, Briefcase, ArrowRight, Search, Check, Shield } from 'lucide-react'
import { register } from '../../api/auth'
import { useAuth } from '../../context/AuthContext'
import { Input, PasswordInput } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import clsx from 'clsx'

const STEPS = ['Account type', 'Your details', 'Security']

export default function RegisterPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [form,    setForm]    = useState({ fullName: '', email: '', password: '', phoneNumber: '', role: 'JOB_SEEKER' })
  const [loading, setLoading] = useState(false)
  const [errors,  setErrors]  = useState({})
  const [step,    setStep]    = useState(0)
  const [mounted, setMounted] = useState(false)
  const [rolePulse, setRolePulse] = useState(null)

  useEffect(() => { setTimeout(() => setMounted(true), 50) }, [])

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleRoleSelect = (role) => {
    setForm(f => ({ ...f, role }))
    setRolePulse(role)
    setTimeout(() => setRolePulse(null), 500)
  }

  const handleNext = (e) => {
    e.preventDefault()
    setStep(s => Math.min(s + 1, 2))
  }
  const handleBack = () => setStep(s => Math.max(s - 1, 0))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setErrors({})
    try {
      const res = await register(form)
      login(res.data.data)
      toast.success('Account created! 🎉', { description: `Welcome to JobConnect, ${form.fullName.split(' ')[0]}!` })
      navigate(form.role === 'EMPLOYER' ? '/employer/dashboard' : '/jobs')
    } catch (err) {
      const data = err.response?.data
      if (data?.data) { setErrors(data.data); setStep(1) }
      else toast.error(data?.message || 'Registration failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-brand-50/30 to-slate-50 flex relative overflow-hidden">

      {/* Background blobs */}
      <div className="absolute top-0 right-1/3 w-96 h-96 rounded-full bg-brand-200/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-brand-300/10 blur-3xl pointer-events-none" />

      {/* ── Left brand panel ── */}
      <div className="hidden lg:flex flex-col justify-between w-[440px] bg-gradient-to-b from-brand-600 to-brand-900 p-12 relative overflow-hidden flex-shrink-0">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-brand-700/30 blur-3xl" />

        <div className="relative">
          <div className="flex items-center gap-2.5 mb-14">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <span className="font-display font-semibold text-xl text-white">JobConnect</span>
          </div>
          <h2 className="font-display text-4xl font-semibold text-white leading-tight mb-4">
            Your next chapter<br />starts here
          </h2>
          <p className="text-brand-200 text-base leading-relaxed">
            Join professionals finding their dream jobs and top companies hiring great talent.
          </p>
        </div>

        {/* Step progress on left panel */}
        <div className="relative space-y-3">
          {STEPS.map((label, i) => (
            <div key={label}
              className={clsx(
                'flex items-center gap-4 rounded-2xl px-5 py-3.5 transition-all duration-300',
                i === step ? 'bg-white/20 backdrop-blur-sm' : 'bg-white/8'
              )}>
              <div className={clsx(
                'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-300',
                i < step  ? 'bg-emerald-400 text-white' :
                i === step ? 'bg-white text-brand-700' :
                             'bg-white/20 text-white/60'
              )}>
                {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </div>
              <span className={clsx('text-sm font-medium transition-colors duration-300',
                i === step ? 'text-white' : i < step ? 'text-brand-200' : 'text-white/50')}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right: form ── */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className={clsx('w-full max-w-md transition-all duration-500',
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6')}>

          {/* Mobile step dots */}
          <div className="flex items-center justify-center gap-2 mb-8 lg:hidden">
            {STEPS.map((_, i) => (
              <div key={i} className={clsx('rounded-full transition-all duration-300',
                i === step ? 'w-6 h-2 bg-brand-500' : i < step ? 'w-2 h-2 bg-emerald-400' : 'w-2 h-2 bg-slate-200')} />
            ))}
          </div>

          <div className="mb-7">
            <p className="section-label">Step {step + 1} of {STEPS.length}</p>
            <h1 className="font-display text-3xl font-semibold text-slate-900">{STEPS[step]}</h1>
            {step === 0 && <p className="text-slate-500 mt-2 text-sm">Already have an account? <Link to="/login" className="text-brand-600 font-medium hover:underline">Sign in</Link></p>}
          </div>

          {/* ── Step 0: Role ── */}
          {step === 0 && (
            <div className="animate-[fadeUp_0.3s_ease]">
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { value: 'JOB_SEEKER', icon: Search,   label: 'Job Seeker',  sub: 'Find your next opportunity', color: 'text-brand-500' },
                  { value: 'EMPLOYER',   icon: Briefcase, label: 'Employer',    sub: 'Post jobs & hire talent',    color: 'text-violet-500' },
                ].map(({ value, icon: Icon, label, sub, color }) => {
                  const active = form.role === value
                  return (
                    <button key={value} type="button"
                      onClick={() => handleRoleSelect(value)}
                      className={clsx(
                        'flex flex-col items-start gap-2 p-5 rounded-2xl border-2 transition-all duration-200 text-left cursor-pointer group',
                        active
                          ? 'border-brand-400 bg-brand-50 shadow-glow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50',
                        rolePulse === value && 'role-pulse'
                      )}>
                      <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200',
                        active ? 'bg-brand-500 text-white shadow-sm' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200')}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className={clsx('font-semibold text-sm', active ? 'text-brand-700' : 'text-slate-700')}>{label}</p>
                        <p className="text-xs text-slate-500 mt-0.5 leading-snug">{sub}</p>
                      </div>
                      {active && (
                        <div className="ml-auto mt-auto">
                          <div className="w-5 h-5 rounded-full bg-brand-500 flex items-center justify-center animate-[popIn_0.25s_ease]">
                            <Check className="h-3 w-3 text-white" />
                          </div>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
              <Button onClick={handleNext} className="w-full group">
                Continue <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          )}

          {/* ── Step 1: Personal details ── */}
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-4 animate-[fadeUp_0.3s_ease]">
              <Input label="Full name" icon={User} placeholder="Jane Doe"
                value={form.fullName} onChange={set('fullName')} required error={errors.fullName} />
              <Input label="Email address" icon={Mail} type="email" placeholder="jane@example.com"
                value={form.email} onChange={set('email')} required error={errors.email} />
              <Input label="Phone number" icon={Phone} type="tel" placeholder="+91 XXXXX XXXXX"
                value={form.phoneNumber} onChange={set('phoneNumber')} error={errors.phoneNumber}
                hint="Optional — for SMS updates" />
              <div className="flex gap-3 pt-1">
                <Button type="button" variant="secondary" onClick={handleBack} className="flex-none px-4">← Back</Button>
                <Button type="submit" className="flex-1 group">
                  Continue <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </form>
          )}

          {/* ── Step 2: Password ── */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-4 animate-[fadeUp_0.3s_ease]">
              <PasswordInput
                label="Create password"
                placeholder="Min. 8 characters"
                value={form.password}
                onChange={set('password')}
                required
                showStrength
                error={errors.password}
              />

              {/* Summary card */}
              <div className="mt-1 p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Account summary</p>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Check className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                  <span className="truncate">{form.role === 'JOB_SEEKER' ? 'Job Seeker' : 'Employer'} account</span>
                </div>
                {form.fullName && (
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <Check className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                    <span className="truncate">{form.fullName}</span>
                  </div>
                )}
                {form.email && (
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <Check className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                    <span className="truncate">{form.email}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="secondary" onClick={handleBack} className="flex-none px-4">← Back</Button>
                <Button type="submit" loading={loading} className="flex-1">
                  Create account 🎉
                </Button>
              </div>
              <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400 mt-1">
                <Shield className="h-3.5 w-3.5 text-brand-300" />
                256-bit encrypted · Never shared
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
