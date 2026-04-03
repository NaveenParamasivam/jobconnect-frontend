import { Link } from 'react-router-dom'
import { MapPin, DollarSign, Calendar, ArrowUpRight, Building2, Clock } from 'lucide-react'
import { Badge, statusVariant } from '../ui/Badge'
import clsx from 'clsx'

const typeStyles = {
  FULL_TIME: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  PART_TIME: 'bg-amber-50  text-amber-700  border border-amber-100',
  CONTRACT:  'bg-violet-50 text-violet-700 border border-violet-100',
  REMOTE:    'bg-sky-50    text-sky-700    border border-sky-100',
}

export default function JobCard({ job, compact }) {
  const deadline = new Date(job.deadline)
  const daysLeft = Math.ceil((deadline - Date.now()) / 86400000)
  const isUrgent = daysLeft > 0 && daysLeft <= 5
  const isExpired = daysLeft <= 0

  return (
    <Link to={`/jobs/${job.id}`}
      className={clsx(
        'group block relative bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col gap-4',
        'transition-all duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
        'hover:-translate-y-1.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.10)] hover:border-brand-200/60',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
        compact && 'p-4 gap-3'
      )}>

      {/* Urgent badge */}
      {isUrgent && !isExpired && (
        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm animate-[popIn_0.3s_ease]">
          URGENT
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Company logo placeholder with gradient */}
          <div className={clsx(
            'w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300',
            'bg-gradient-to-br from-brand-50 to-brand-100 text-brand-500',
            'group-hover:from-brand-100 group-hover:to-brand-200 group-hover:scale-105'
          )}>
            <Building2 className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h3 className={clsx(
              'font-semibold text-slate-900 truncate leading-snug',
              'group-hover:text-brand-600 transition-colors duration-200',
              compact ? 'text-sm' : 'text-base'
            )}>
              {job.title}
            </h3>
            <p className="text-sm text-slate-500 truncate">{job.employerName}</p>
          </div>
        </div>
        <ArrowUpRight className={clsx(
          'h-4 w-4 flex-shrink-0 mt-0.5 transition-all duration-200',
          'text-slate-300 group-hover:text-brand-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
        )} />
      </div>

      {/* Meta row */}
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-slate-400" />{job.location}
        </span>
        {job.salary && (
          <span className="flex items-center gap-1.5">
            <DollarSign className="h-3.5 w-3.5 text-slate-400" />
            ₹{(job.salary / 1000).toFixed(0)}k/yr
          </span>
        )}
        <span className={clsx('flex items-center gap-1.5', isUrgent && 'text-red-500 font-medium', isExpired && 'text-slate-400 line-through')}>
          <Clock className="h-3.5 w-3.5" />
          {isExpired ? 'Expired' : daysLeft === 1 ? 'Last day!' : `${daysLeft}d left`}
        </span>
      </div>

      {/* Footer tags */}
      <div className="flex items-center gap-2 flex-wrap">
        {job.jobType && (
          <span className={clsx('text-xs font-medium px-2.5 py-1 rounded-lg transition-colors duration-200',
            typeStyles[job.jobType] || typeStyles.FULL_TIME)}>
            {job.jobType.replace('_', ' ')}
          </span>
        )}
        {job.category && (
          <span className="badge bg-slate-100 text-slate-500">{job.category}</span>
        )}
        {!compact && <Badge variant={statusVariant(job.status)} className="ml-auto">{job.status}</Badge>}
      </div>

      {/* Hover shimmer line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-400 to-brand-600 rounded-b-2xl
        scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </Link>
  )
}
