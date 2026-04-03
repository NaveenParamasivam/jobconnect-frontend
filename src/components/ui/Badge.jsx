import clsx from 'clsx'

const variants = {
  default:     'bg-slate-100 text-slate-700',
  brand:       'bg-brand-50 text-brand-700',
  success:     'bg-emerald-50 text-emerald-700',
  warning:     'bg-amber-50 text-amber-700',
  danger:      'bg-red-50 text-red-700',
  info:        'bg-sky-50 text-sky-700',
  purple:      'bg-violet-50 text-violet-700',
}

export function Badge({ children, variant = 'default', className }) {
  return (
    <span className={clsx('badge', variants[variant], className)}>
      {children}
    </span>
  )
}

export const statusVariant = (status) => ({
  PENDING:     'warning',
  REVIEWED:    'info',
  SHORTLISTED: 'purple',
  REJECTED:    'danger',
  ACCEPTED:    'success',
  ACTIVE:      'success',
  CLOSED:      'default',
  DRAFT:       'warning',
}[status] || 'default')
