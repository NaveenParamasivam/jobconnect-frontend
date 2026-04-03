import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import { FileText, MapPin, Calendar, ExternalLink } from 'lucide-react'
import { getMyApplications } from '../../api/jobs'
import { PageLoader } from '../../components/ui/Spinner'
import { Badge, statusVariant } from '../../components/ui/Badge'
import { EmptyState } from '../../components/ui/EmptyState'
import { Button } from '../../components/ui/Button'

export default function MyApplicationsPage() {
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMyApplications()
      .then(res => setApps(res.data?.data ?? []))
      .catch(() => toast.error('Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <PageLoader />

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 animate-fade-up">
        <p className="section-label">Seeker portal</p>
        <h1 className="font-display text-3xl font-semibold text-slate-900">My Applications</h1>
        <p className="text-slate-500 mt-1 text-sm">{apps.length} application{apps.length !== 1 ? 's' : ''} submitted</p>
      </div>

      {apps.length === 0 ? (
        <EmptyState icon={FileText} title="No applications yet" description="Browse jobs and apply to positions that match your skills."
          action={<Button as={Link} to="/jobs" variant="primary"><ExternalLink className="h-4 w-4" />Browse Jobs</Button>} />
      ) : (
        <div className="space-y-3 stagger">
          {apps.map(app => (
            <div key={app.id} className="card p-5 flex items-center gap-4 animate-fade-up">
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link to={`/jobs/${app.jobId}`} className="font-semibold text-slate-900 hover:text-brand-600 transition-colors">
                      {app.jobTitle}
                    </Link>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{app.jobLocation}</span>
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />Applied {new Date(app.appliedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Badge variant={statusVariant(app.status)} className="flex-shrink-0">{app.status}</Badge>
                </div>
                {app.coverLetter && (
                  <p className="mt-2.5 text-xs text-slate-500 line-clamp-2 italic">"{app.coverLetter}"</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
