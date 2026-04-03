import client from './client'

export const getAllJobs               = ()            => client.get('/jobs')
export const getJobById               = (id)          => client.get(`/jobs/${id}`)
export const searchJobs               = (params)      => client.get('/jobs/search', { params })
export const createJob                = (data)        => client.post('/employer/jobs', data)
export const updateJob                = (id, data)    => client.put(`/employer/jobs/${id}`, data)
export const deleteJob                = (id)          => client.delete(`/employer/jobs/${id}`)
export const getMyPostedJobs          = ()            => client.get('/employer/jobs')
export const getAllApplications        = ()            => client.get('/employer/applications')
export const getJobApplications       = (jobId)       => client.get(`/employer/jobs/${jobId}/applications`)
export const updateApplicationStatus  = (id, data)    => client.patch(`/employer/applications/${id}/status`, data)
export const applyToJob               = (jobId, data) => client.post(`/seeker/jobs/${jobId}/apply`, data)
export const getMyApplications        = ()            => client.get('/seeker/applications')
