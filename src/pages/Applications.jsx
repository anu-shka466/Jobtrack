import { useState } from 'react'
import { Search, Plus } from 'lucide-react'
import JobTable from '../components/JobTable'
import EmptyState from '../components/EmptyState'

const FILTER_OPTIONS = ['All', 'Applied', 'Interview', 'Offer', 'Rejected']

function Applications({ jobs, onAddClick, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredJobs = jobs.filter((job) => {
    const term = searchTerm.trim().toLowerCase()
    const matchesSearch =
      term === '' ||
      job.company.toLowerCase().includes(term) ||
      job.position.toLowerCase().includes(term)
    const matchesStatus = statusFilter === 'All' || job.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const hasNoJobsAtAll = jobs.length === 0

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Applications</h2>
          <p className="page-subtitle">Manage and track all your job applications.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddClick}>
          <Plus size={18} />
          Add Application
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-input-wrapper">
          <Search size={17} className="search-input-icon" />
          <input
            type="text"
            placeholder="Search by company or position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search applications"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
          className="filter-select"
        >
          {FILTER_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <p className="result-count">
        {filteredJobs.length} {filteredJobs.length === 1 ? 'result' : 'results'}
      </p>

      <div className="section-card">
        {hasNoJobsAtAll ? (
          <EmptyState
            title="No applications yet"
            message="Start tracking your job and internship applications by adding your first one."
            actionLabel="Add Application"
            onAction={onAddClick}
          />
        ) : filteredJobs.length === 0 ? (
          <EmptyState
            title="No matching applications"
            message="Try adjusting your search or filter to find what you're looking for."
          />
        ) : (
          <JobTable jobs={filteredJobs} onDelete={onDelete} />
        )}
      </div>
    </div>
  )
}

export default Applications
