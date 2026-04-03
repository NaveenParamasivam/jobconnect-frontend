import { useState, useId } from 'react'
import { Eye, EyeOff, Check, AlertCircle } from 'lucide-react'
import clsx from 'clsx'

/* PasswordInput — show/hide toggle with strength meter */
export function PasswordInput({ label, error, showStrength, className, ...props }) {
  const [visible, setVisible] = useState(false)
  const id = useId()
  const value = props.value || ''

  const strength = showStrength ? getStrength(value) : null

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-700 flex items-center justify-between">
          {label}
          {showStrength && value.length > 0 && (
            <span className={clsx('text-xs font-medium transition-colors', strength.color)}>
              {strength.label}
            </span>
          )}
        </label>
      )}
      <div className="relative group">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10">
          <svg className={clsx('h-4 w-4 transition-colors duration-200', error ? 'text-red-400' : 'text-slate-400 group-focus-within:text-brand-500')}
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </span>
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          className={clsx(
            'input pl-10 pr-10 transition-all duration-200',
            'group-focus-within:border-brand-400 group-focus-within:ring-2 group-focus-within:ring-brand-500/20',
            error && 'border-red-400 focus:ring-red-500/20 focus:border-red-400',
            className
          )}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible(v => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className={clsx(
            'absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-md',
            'text-slate-400 hover:text-slate-700 transition-all duration-150',
            'focus:outline-none focus:ring-2 focus:ring-brand-500/30',
            'active:scale-90'
          )}
        >
          <span className="relative block w-4 h-4">
            <Eye className={clsx('absolute inset-0 h-4 w-4 transition-all duration-200',
              visible ? 'opacity-0 scale-75 rotate-12' : 'opacity-100 scale-100 rotate-0')} />
            <EyeOff className={clsx('absolute inset-0 h-4 w-4 transition-all duration-200',
              visible ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-75 -rotate-12')} />
          </span>
        </button>
      </div>

      {/* Strength bar */}
      {showStrength && value.length > 0 && (
        <div className="flex gap-1 mt-0.5">
          {[1,2,3,4].map(i => (
            <div key={i} className={clsx(
              'h-1 flex-1 rounded-full transition-all duration-400',
              i <= strength.score ? strength.barColor : 'bg-slate-100'
            )} />
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-500 animate-[slideDown_0.2s_ease]">
          <AlertCircle className="h-3 w-3 flex-shrink-0" />{error}
        </p>
      )}
    </div>
  )
}

/* Standard Input with icon + animated focus ring + error */
export function Input({ label, error, icon: Icon, hint, className, ...props }) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-700 flex items-center justify-between">
          {label}
          {hint && <span className="text-xs text-slate-400 font-normal">{hint}</span>}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <Icon className={clsx(
            'absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none transition-colors duration-200',
            error ? 'text-red-400' : 'text-slate-400 group-focus-within:text-brand-500'
          )} />
        )}
        <input
          id={id}
          className={clsx(
            'input transition-all duration-200',
            'group-focus-within:border-brand-400 group-focus-within:ring-2 group-focus-within:ring-brand-500/20',
            Icon && 'pl-10',
            error && 'border-red-400 focus:ring-red-500/20 focus:border-red-400',
            className
          )}
          {...props}
        />
        {/* Success indicator when field has valid value */}
        {props.value && !error && props.type === 'email' && props.value.includes('@') && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 animate-[popIn_0.25s_ease]">
            <Check className="h-4 w-4 text-emerald-500" />
          </span>
        )}
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-500 animate-[slideDown_0.2s_ease]">
          <AlertCircle className="h-3 w-3 flex-shrink-0" />{error}
        </p>
      )}
    </div>
  )
}

export function Textarea({ label, error, hint, className, ...props }) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-700 flex items-center justify-between">
          {label}
          {hint && <span className="text-xs text-slate-400 font-normal">{hint}</span>}
        </label>
      )}
      <textarea
        id={id}
        className={clsx(
          'input resize-none transition-all duration-200',
          'focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20',
          error && 'border-red-400 focus:ring-red-500/20',
          className
        )}
        {...props}
      />
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-500 animate-[slideDown_0.2s_ease]">
          <AlertCircle className="h-3 w-3 flex-shrink-0" />{error}
        </p>
      )}
    </div>
  )
}

export function Select({ label, error, children, className, ...props }) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-sm font-medium text-slate-700">{label}</label>}
      <select
        id={id}
        className={clsx(
          'input bg-white cursor-pointer transition-all duration-200',
          'focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20',
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-500 animate-[slideDown_0.2s_ease]">
          <AlertCircle className="h-3 w-3 flex-shrink-0" />{error}
        </p>
      )}
    </div>
  )
}

/* Password strength calculator */
function getStrength(password) {
  let score = 0
  if (password.length >= 8)  score++
  if (password.length >= 12) score++
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  const capped = Math.min(score, 4)

  const map = {
    0: { label: 'Too weak',  color: 'text-red-500',    barColor: 'bg-red-400' },
    1: { label: 'Weak',      color: 'text-orange-500',  barColor: 'bg-orange-400' },
    2: { label: 'Fair',      color: 'text-amber-500',   barColor: 'bg-amber-400' },
    3: { label: 'Good',      color: 'text-blue-500',    barColor: 'bg-blue-400' },
    4: { label: 'Strong',    color: 'text-emerald-500', barColor: 'bg-emerald-500' },
  }
  return { score: capped, ...map[capped] }
}
