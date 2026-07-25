import { Trash2, Building2 } from 'lucide-react'
import { getStatusMeta, formatDate } from '../data/jobs'

function JobCard({ job, onDelete }) {
  const status = getStatusMeta(job.status)

  function handleDelete() {
    const confirmed = window.confirm(
      `Remove the application to ${job.company} for ${job.position}?`
    )
    if (confirmed) {
      onDelete(job.id)
    }
  }

  return (
    <div className="job-card">
      <div className="job-card-icon">
        <Building2 size={18} />
      </div>

      <div className="job-card-details">
        <p className="job-card-company">{job.company}</p>
        <p className="job-card-position">{job.position}</p>
      </div>

      <div className="job-card-meta">
        <span className={`status-badge ${status.className}`}>{status.label}</span>
        <span className="job-card-date">{formatDate(job.date)}</span>
      </div>

      <button
        className="job-card-delete-btn"
        onClick={handleDelete}
        aria-label={`Delete application to ${job.company}`}
      >
        <Trash2 size={16} />
      </button>
    </div>
  )
}

export default JobCard
