import { useEffect, useState, useCallback, useRef } from 'react'
import { toast } from 'sonner'
import { Search, SlidersHorizontal, X, Briefcase, ChevronDown } from 'lucide-react'
import { getAllJobs, searchJobs } from '../../api/jobs'
import JobCard from '../../components/jobs/JobCard'
import { EmptyState } from '../../components/ui/EmptyState'
import { Button } from '../../components/ui/Button'
import { SkeletonJobGrid } from '../../components/ui/Skeleton'
import clsx from 'clsx'

const CATEGORIES = ['Engineering','Design','Marketing','Sales','Finance','HR','Other']
const JOB_TYPES  = ['FULL_TIME','PART_TIME','CONTRACT','REMOTE']

export default function JobListPage() {
  const [jobs,       setJobs]       = useState([])
  const [loading,    setLoading]    = useState(true)
  const [searching,  setSearching]  = useState(false)
  const [showFilter, setShowFilter] = useState(false)
  const [filters,    setFilters]    = useState({ keyword: '', location: '', category: '', jobType: '' })
  const debounceRef  = useRef(null)
  const inputRef     = useRef(null)

  const fetchJobs = useCallback(async (f) => {
    setSearching(true)
    try {
      const hasFilter = Object.values(f).some(v => v?.trim())
      const res = hasFilter ? await searchJobs(f) : await getAllJobs()
      setJobs(res.data?.data ?? [])
    } catch { toast.error('Failed to load jobs') }
    finally { setSearching(false); setLoading(false) }
  }, [])

  useEffect(() => { fetchJobs(filters) }, [])

  const set = (k) => (e) => {
    const next = { ...filters, [k]: e.target.value }
    setFilters(next)
    // Live search debounce for keyword only
    if (k === 'keyword') {
      clearTimeout(debounceRef.current)
      debounceRef.current = setTimeout(() => fetchJobs(next), 350)
    }
  }

  const handleSearch = (e) => { e.preventDefault(); fetchJobs(filters) }
  const clearFilters = () => {
    const f = { keyword: '', location: '', category: '', jobType: '' }
    setFilters(f); fetchJobs(f)
    inputRef.current?.focus()
  }
  const hasFilters = Object.values(filters).some(v => v)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* Hero */}
      <div className="text-center mb-10 animate-[fadeUp_0.5s_ease]">
        <p className="section-label">Discover opportunities</p>
        <h1 className="font-display text-4xl font-semibold text-slate-900 mb-3">
          Find your perfect role
        </h1>
        <p className="text-slate-500 mb-8 text-sm">
          {loading ? 'Loading jobs…' : `${jobs.length} position${jobs.length !== 1 ? 's' : ''} available right now`}
        </p>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto group">
          <div className={clsx(
            'flex gap-2 p-1.5 bg-white rounded-2xl border transition-all duration-250',
            'group-focus-within:border-brand-300 group-focus-within:shadow-[0_0_0_4px_rgba(61,101,250,0.08)]',
            'border-slate-200 shadow-card'
          )}>
            <div className="flex-1 flex items-center gap-2 pl-3">
              <Search className={clsx('h-4 w-4 flex-shrink-0 transition-colors duration-200',
                searching ? 'text-brand-500 animate-pulse' : 'text-slate-400')} />
              <input
                ref={inputRef}
                value={filters.keyword}
                onChange={set('keyword')}
                placeholder="Job title or keyword…"
                className="flex-1 text-sm outline-none placeholder-slate-400 text-slate-900 bg-transparent"
              />
              {filters.keyword && (
                <button type="button" onClick={() => { set('keyword')({ target: { value: '' } }); inputRef.current?.focus() }}
                  className="p-0.5 rounded-md text-slate-400 hover:text-slate-600 transition-colors active:scale-90">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="w-px bg-slate-200 self-stretch my-1.5" />
            <input
              value={filters.location}
              onChange={set('location')}
              onBlur={() => fetchJobs(filters)}
              placeholder="Location…"
              className="w-32 text-sm outline-none placeholder-slate-400 text-slate-900 px-3 bg-transparent"
            />
            <Button type="submit" className="rounded-xl px-5 text-sm">
              {searching ? (
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              ) : 'Search'}
            </Button>
          </div>
        </form>
      </div>

      {/* Filter controls */}
      <div className="flex items-center justify-between mb-5 animate-[fadeUp_0.5s_ease_0.1s_both]">
        <p className="text-sm text-slate-500">
          {searching ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce" style={{animationDelay:'0ms'}} />
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce" style={{animationDelay:'150ms'}} />
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce" style={{animationDelay:'300ms'}} />
            </span>
          ) : `${jobs.length} result${jobs.length !== 1 ? 's' : ''}`}
        </p>
        <div className="flex items-center gap-2">
          {hasFilters && (
            <button onClick={clearFilters}
              className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all active:scale-95">
              <X className="h-3.5 w-3.5" />Clear
            </button>
          )}
          <button onClick={() => setShowFilter(s => !s)}
            className={clsx('flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all active:scale-95',
              showFilter ? 'bg-brand-50 border-brand-200 text-brand-600' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300')}>
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
            <ChevronDown className={clsx('h-3.5 w-3.5 transition-transform duration-200', showFilter && 'rotate-180')} />
          </button>
        </div>
      </div>

      {/* Filter panel */}
      <div className={clsx(
        'overflow-hidden transition-all duration-300 ease-in-out',
        showFilter ? 'max-h-40 opacity-100 mb-6' : 'max-h-0 opacity-0'
      )}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-white rounded-2xl border border-slate-200">
          <select value={filters.category} onChange={set('category')} onBlur={() => fetchJobs(filters)} className="input text-sm">
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={filters.jobType} onChange={set('jobType')} onBlur={() => fetchJobs(filters)} className="input text-sm">
            <option value="">All Types</option>
            {JOB_TYPES.map(t => <option key={t} value={t}>{t.replace('_',' ')}</option>)}
          </select>
          <button onClick={() => fetchJobs(filters)} className="btn-primary col-span-2 sm:col-span-1 text-sm">Apply filters</button>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <SkeletonJobGrid count={6} />
      ) : jobs.length === 0 ? (
        <EmptyState icon={Briefcase} title="No jobs found" description="Try adjusting your search filters." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
          {jobs.map((job, i) => (
            <div key={job.id} className="animate-[fadeUp_0.4s_ease_both]" style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}>
              <JobCard job={job} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
