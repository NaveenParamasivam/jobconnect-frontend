import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { toast } from 'sonner'
import { ArrowLeft, Briefcase } from 'lucide-react'
import { createJob, updateJob, getJobById } from '../../api/jobs'
import { Input, Textarea, Select } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { PageLoader } from '../../components/ui/Spinner'

const EMPTY = { title: '', description: '', location: '', salary: '', deadline: '', jobType: 'FULL_TIME', category: '' }
const JOB_TYPES  = ['FULL_TIME','PART_TIME','CONTRACT','REMOTE']
const CATEGORIES = ['Engineering','Design','Marketing','Sales','Finance','HR','Other']

export default function JobFormPage() {
  const { jobId }  = useParams()
  const navigate   = useNavigate()
  const isEdit     = Boolean(jobId)
  const [form,     setForm]     = useState(EMPTY)
  const [loading,  setLoading]  = useState(false)
  const [fetching, setFetching] = useState(isEdit)
  const [errors,   setErrors]   = useState({})

  useEffect(() => {
    if (!isEdit) return
    getJobById(jobId)
      .then(res => {
        const j = res.data?.data
        setForm({ title: j.title, description: j.description, location: j.location,
          salary: j.salary || '', deadline: j.deadline, jobType: j.jobType || 'FULL_TIME', category: j.category || '' })
      })
      .catch(() => toast.error('Failed to load job'))
      .finally(() => setFetching(false))
  }, [jobId, isEdit])

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setErrors({})
    const payload = { ...form, salary: form.salary ? parseFloat(form.salary) : null }
    try {
      if (isEdit) { await updateJob(jobId, payload); toast.success('Job updated!') }
      else        { await createJob(payload);         toast.success('Job posted! 🎉') }
      navigate('/employer/dashboard')
    } catch (err) {
      const data = err.response?.data
      if (data?.data) setErrors(data.data)
      else toast.error(data?.message || 'Failed to save')
    } finally { setLoading(false) }
  }

  if (fetching) return <PageLoader />

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/employer/dashboard" className="btn-ghost -ml-2 mb-6 text-slate-500">
        <ArrowLeft className="h-4 w-4" />Back to dashboard
      </Link>

      <div className="mb-8 animate-fade-up">
        <p className="section-label">{isEdit ? 'Edit listing' : 'New listing'}</p>
        <h1 className="font-display text-3xl font-semibold text-slate-900">
          {isEdit ? 'Update job posting' : 'Post a new job'}
        </h1>
        <p className="text-slate-500 mt-1 text-sm">Fill in the details to {isEdit ? 'update your' : 'publish your'} job listing</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 animate-fade-up" style={{animationDelay:'60ms'}}>
        {/* Basic info */}
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-brand-500" />Basic information
          </h2>
          <Input label="Job title *" placeholder="e.g. Senior Backend Developer" value={form.title} onChange={set('title')} required error={errors.title} />
          <Textarea label="Job description *" placeholder="Describe the role, responsibilities, requirements, and what you're looking for…" value={form.description} onChange={set('description')} required rows={7} error={errors.description} />
        </div>

        {/* Details */}
        <div className="card p-6 space-y-5">
          <h2 className="font-semibold text-slate-800">Job details</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Location *" placeholder="Chennai, India" value={form.location} onChange={set('location')} required error={errors.location} />
            <Input label="Salary (₹/yr)" type="number" placeholder="e.g. 800000" value={form.salary} onChange={set('salary')} error={errors.salary} />
            <Input label="Application deadline *" type="date" value={form.deadline} onChange={set('deadline')} required error={errors.deadline} />
            <Select label="Job type" value={form.jobType} onChange={set('jobType')}>
              {JOB_TYPES.map(t => <option key={t} value={t}>{t.replace('_',' ')}</option>)}
            </Select>
          </div>
          <Select label="Category" value={form.category} onChange={set('category')}>
            <option value="">Select a category</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </Select>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <Button type="button" variant="secondary" onClick={() => navigate('/employer/dashboard')}>Cancel</Button>
          <Button type="submit" loading={loading}>
            {isEdit ? 'Update posting' : 'Publish job'}
          </Button>
        </div>
      </form>
    </div>
  )
}
