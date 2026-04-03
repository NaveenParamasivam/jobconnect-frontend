import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { toast } from 'sonner'
import { ArrowLeft, Users, Mail, Calendar, FileText, ExternalLink } from 'lucide-react'
import { getJobApplications, updateApplicationStatus } from '../../api/jobs'
import { PageLoader } from '../../components/ui/Spinner'
import { Badge, statusVariant } from '../../components/ui/Badge'
import { EmptyState } from '../../components/ui/EmptyState'

const STATUSES = ['PENDING','REVIEWED','SHORTLISTED','REJECTED','ACCEPTED']

export default function ApplicationsPage() {
  const { jobId }  = useParams()
  const [apps,     setApps]    = useState([])
  const [loading,  setLoading] = useState(true)
  const [updating, setUpdating] = useState(null)

  const fetchApps = () => {
    setLoading(true)
    getJobApplications(jobId)
      .then(res => setApps(res.data?.data ?? []))
      .catch(() => toast.error('Failed to load'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchApps() }, [jobId])

  const handleStatusChange = async (appId, status) => {
    setUpdating(appId)
    try {
      await updateApplicationStatus(appId, { status })
      toast.success(`Marked as ${status.toLowerCase()}`)
      fetchApps()
    } catch { toast.error('Failed to update status') }
    finally { setUpdating(null) }
  }

  if (loading) return <PageLoader />

  const counts = STATUSES.reduce((acc, s) => ({ ...acc, [s]: apps.filter(a => a.status === s).length }), {})

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/employer/dashboard" className="btn-ghost -ml-2 mb-6 text-slate-500">
        <ArrowLeft className="h-4 w-4" />Back to dashboard
      </Link>

      <div className="mb-6 animate-fade-up">
        <p className="section-label">Applicants</p>
        <h1 className="font-display text-3xl font-semibold text-slate-900">Applications</h1>
        <p className="text-slate-500 mt-1 text-sm">{apps.length} total · {counts.PENDING} pending review</p>
      </div>

      {/* Status strip */}
      <div className="flex flex-wrap gap-2 mb-6 animate-fade-up" style={{animationDelay:'60ms'}}>
        {STATUSES.map(s => (
          <div key={s} className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-xl border border-slate-200 text-xs">
            <Badge variant={statusVariant(s)}>{s}</Badge>
            <span className="font-semibold text-slate-700">{counts[s]}</span>
          </div>
        ))}
      </div>

      {apps.length === 0 ? (
        <EmptyState icon={Users} title="No applications yet" description="Applications will appear here once candidates apply to this job." />
      ) : (
        <div className="space-y-3 stagger">
          {apps.map(app => (
            <div key={app.id} className="card p-5 animate-fade-up">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-600 font-semibold text-sm flex-shrink-0">
                  {app.applicantName?.[0]?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <p className="font-semibold text-slate-900">{app.applicantName}</p>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-xs text-slate-500">
                        <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{app.applicantEmail}</span>
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />Applied {new Date(app.appliedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge variant={statusVariant(app.status)}>{app.status}</Badge>
                      <select value={app.status}
                        onChange={e => handleStatusChange(app.id, e.target.value)}
                        disabled={updating === app.id}
                        className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500/30 cursor-pointer disabled:opacity-50">
                        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  {app.coverLetter && (
                    <div className="mt-3 p-3 bg-slate-50 rounded-xl text-xs text-slate-600 leading-relaxed italic">
                      "{app.coverLetter.length > 250 ? app.coverLetter.slice(0, 250) + '…' : app.coverLetter}"
                    </div>
                  )}
                  {app.resumeUrl && (
                    <a href={app.resumeUrl} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2.5 text-xs text-brand-600 font-medium hover:underline">
                      <FileText className="h-3 w-3" />View Resume <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
