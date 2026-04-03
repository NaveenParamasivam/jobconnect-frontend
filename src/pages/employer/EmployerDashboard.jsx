import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { PlusCircle, Briefcase, Users, TrendingUp, Clock, MoreVertical, Edit, Trash2, Eye } from 'lucide-react'
import { getMyPostedJobs, deleteJob, getAllApplications } from '../../api/jobs'
import { useAuth } from '../../context/AuthContext'
import { PageLoader } from '../../components/ui/Spinner'
import { Badge, statusVariant } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/EmptyState'
import clsx from 'clsx'

function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <div className="card p-5 flex gap-4 items-start">
      <div className={clsx('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', color)}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-2xl font-display font-semibold text-slate-900">{value}</p>
        <p className="text-sm text-slate-600 font-medium">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

export default function EmployerDashboard() {
  const { user } = useAuth()
  const [jobs,    setJobs]    = useState([])
  const [apps,    setApps]    = useState([])
  const [loading, setLoading] = useState(true)
  const [openMenu, setOpenMenu] = useState(null)

  const fetchData = async () => {
    setLoading(true)
    try {
      const [j, a] = await Promise.all([getMyPostedJobs(), getAllApplications()])
      setJobs(j.data?.data ?? [])
      setApps(a.data?.data ?? [])
    } catch { toast.error('Failed to load dashboard') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchData() }, [])

  const handleDelete = async (jobId) => {
    if (!window.confirm('Delete this job posting?')) return
    try { await deleteJob(jobId); toast.success('Job deleted'); fetchData() }
    catch { toast.error('Failed to delete') }
  }

  if (loading) return <PageLoader />

  const activeJobs   = jobs.filter(j => j.status === 'ACTIVE').length
  const pendingApps  = apps.filter(a => a.status === 'PENDING').length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 animate-fade-up">
        <div>
          <p className="section-label">Employer portal</p>
          <h1 className="font-display text-3xl font-semibold text-slate-900">Good to see you, {user?.fullName?.split(' ')[0]}!</h1>
          <p className="text-slate-500 mt-1 text-sm">Here's an overview of your hiring activity</p>
        </div>
        <Link to="/employer/jobs/new" className="btn-primary">
          <PlusCircle className="h-4 w-4" />Post a Job
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 stagger">
        {[
          { icon: Briefcase, label: 'Total jobs', value: jobs.length, sub: 'Posted', color: 'bg-brand-50 text-brand-600' },
          { icon: TrendingUp, label: 'Active listings', value: activeJobs, sub: 'Receiving apps', color: 'bg-emerald-50 text-emerald-600' },
          { icon: Users, label: 'Applications', value: apps.length, sub: 'Total received', color: 'bg-violet-50 text-violet-600' },
          { icon: Clock, label: 'Pending review', value: pendingApps, sub: 'Awaiting action', color: 'bg-amber-50 text-amber-600' },
        ].map(s => <div key={s.label} className="animate-fade-up"><StatCard {...s} /></div>)}
      </div>

      {/* Jobs table */}
      <div className="card overflow-hidden animate-fade-up" style={{animationDelay:'200ms'}}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">Your Job Postings</h2>
          <Link to="/employer/jobs/new" className="btn-secondary text-xs">+ New</Link>
        </div>
        {jobs.length === 0 ? (
          <EmptyState icon={Briefcase} title="No jobs posted yet"
            description="Create your first job posting to start receiving applications."
            action={<Link to="/employer/jobs/new" className="btn-primary text-sm"><PlusCircle className="h-4 w-4"/>Post Job</Link>} />
        ) : (
          <div className="divide-y divide-slate-50">
            {jobs.map(job => {
              const jobApps = apps.filter(a => a.jobId === job.id)
              return (
                <div key={job.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/60 transition-colors group relative">
                  <div className="flex-1 min-w-0">
                    <Link to={`/jobs/${job.id}`} className="font-medium text-slate-800 hover:text-brand-600 transition-colors text-sm">{job.title}</Link>
                    <p className="text-xs text-slate-500 mt-0.5">{job.location} · Deadline {new Date(job.deadline).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <Badge variant={statusVariant(job.status)}>{job.status}</Badge>
                    <Link to={`/employer/jobs/${job.id}/applications`}
                      className="text-xs font-medium text-brand-600 bg-brand-50 px-2.5 py-1 rounded-lg hover:bg-brand-100 transition-colors">
                      {jobApps.length} apps
                    </Link>
                    <div className="relative">
                      <button onClick={() => setOpenMenu(openMenu === job.id ? null : job.id)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors opacity-0 group-hover:opacity-100">
                        <MoreVertical className="h-4 w-4 text-slate-500" />
                      </button>
                      {openMenu === job.id && (
                        <div className="absolute right-0 top-8 z-10 w-40 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 animate-fade-up">
                          <Link to={`/employer/jobs/${job.id}/edit`} onClick={() => setOpenMenu(null)}
                            className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                            <Edit className="h-3.5 w-3.5" />Edit
                          </Link>
                          <Link to={`/employer/jobs/${job.id}/applications`} onClick={() => setOpenMenu(null)}
                            className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50">
                            <Eye className="h-3.5 w-3.5" />View apps
                          </Link>
                          <button onClick={() => { setOpenMenu(null); handleDelete(job.id) }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-red-600 hover:bg-red-50">
                            <Trash2 className="h-3.5 w-3.5" />Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
