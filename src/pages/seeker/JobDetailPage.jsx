import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { MapPin, DollarSign, Calendar, Clock, Tag, ArrowLeft, Send, Building2, CheckCircle2 } from 'lucide-react'
import { getJobById, applyToJob } from '../../api/jobs'
import { useAuth } from '../../context/AuthContext'
import { PageLoader } from '../../components/ui/Spinner'
import { Badge, statusVariant } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Textarea, Input } from '../../components/ui/Input'

export default function JobDetailPage() {
  const { jobId }  = useParams()
  const navigate   = useNavigate()
  const { user, isJobSeeker } = useAuth()
  const [job,      setJob]      = useState(null)
  const [loading,  setLoading]  = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [applied,  setApplied]  = useState(false)
  const [applying, setApplying] = useState(false)
  const [form,     setForm]     = useState({ coverLetter: '', resumeUrl: '' })

  useEffect(() => {
    getJobById(jobId)
      .then(res => setJob(res.data?.data))
      .catch(() => toast.error('Job not found'))
      .finally(() => setLoading(false))
  }, [jobId])

  const handleApply = async (e) => {
    e.preventDefault()
    if (!user) { navigate('/login'); return }
    setApplying(true)
    try {
      await applyToJob(jobId, form)
      setApplied(true)
      setShowForm(false)
      toast.success('Application submitted successfully! 🎉')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Application failed')
    } finally { setApplying(false) }
  }

  if (loading) return <PageLoader />
  if (!job) return <div className="text-center py-20 text-slate-500">Job not found.</div>

  const daysLeft = Math.ceil((new Date(job.deadline) - Date.now()) / 86400000)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate(-1)} className="btn-ghost mb-6 -ml-2 text-slate-500">
        <ArrowLeft className="h-4 w-4" />Back to jobs
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Header card */}
          <div className="card p-7 animate-fade-up">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 flex items-center justify-center flex-shrink-0">
                <Building2 className="h-8 w-8 text-brand-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="font-display text-2xl font-semibold text-slate-900 mb-1">{job.title}</h1>
                <p className="text-brand-600 font-medium">{job.employerName}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.location}</span>
                  {job.salary && <span className="flex items-center gap-1.5"><DollarSign className="h-4 w-4" />₹{job.salary.toLocaleString()}/yr</span>}
                  <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{job.jobType?.replace('_',' ')}</span>
                  <span className={`flex items-center gap-1.5 ${daysLeft <= 5 ? 'text-red-500' : ''}`}>
                    <Calendar className="h-4 w-4" />
                    {daysLeft > 0 ? `${daysLeft} days left` : 'Deadline passed'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="card p-7 animate-fade-up" style={{animationDelay:'60ms'}}>
            <h2 className="font-semibold text-slate-900 mb-4">Job Description</h2>
            <div className="prose prose-sm max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap">{job.description}</div>
          </div>

          {/* Apply form */}
          {showForm && (
            <div className="card p-7 border-brand-200 animate-fade-up">
              <h2 className="font-semibold text-slate-900 mb-5">Submit your application</h2>
              <form onSubmit={handleApply} className="space-y-4">
                <Textarea label="Cover letter" placeholder="Tell the employer why you're a great fit for this role…" value={form.coverLetter} onChange={e => setForm(f => ({ ...f, coverLetter: e.target.value }))} rows={5} />
                <Input label="Resume URL (optional)" type="url" placeholder="https://drive.google.com/…" value={form.resumeUrl} onChange={e => setForm(f => ({ ...f, resumeUrl: e.target.value }))} />
                <div className="flex gap-3 pt-1">
                  <Button type="submit" loading={applying} className="flex-1">
                    <Send className="h-4 w-4" />Submit Application
                  </Button>
                  <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="card p-5 sticky top-24 animate-fade-up" style={{animationDelay:'120ms'}}>
            <div className="space-y-3 mb-5">
              {job.category && <div className="flex items-center gap-2 text-sm"><Tag className="h-4 w-4 text-slate-400" /><span className="text-slate-600">{job.category}</span></div>}
              <div className="flex items-center gap-2 text-sm"><Calendar className="h-4 w-4 text-slate-400" /><span className="text-slate-600">Deadline: {new Date(job.deadline).toLocaleDateString()}</span></div>
            </div>
            <div className="space-y-2 mb-5">
              <Badge variant={statusVariant(job.status)} className="w-full justify-center py-1.5 text-xs">{job.status}</Badge>
              {job.jobType && <Badge variant="brand" className="w-full justify-center py-1.5 text-xs">{job.jobType.replace('_',' ')}</Badge>}
            </div>
            {applied ? (
              <div className="flex items-center justify-center gap-2 p-3 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium">
                <CheckCircle2 className="h-4 w-4" />Applied successfully!
              </div>
            ) : isJobSeeker ? (
              <Button onClick={() => setShowForm(s => !s)} className="w-full" variant={showForm ? 'secondary' : 'primary'}>
                {showForm ? 'Cancel' : <><Send className="h-4 w-4" />Apply Now</>}
              </Button>
            ) : !user ? (
              <Button onClick={() => navigate('/login')} className="w-full">Sign in to apply</Button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
