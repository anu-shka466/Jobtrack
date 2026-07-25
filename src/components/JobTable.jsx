import { Trash2 } from 'lucide-react'
import { getStatusMeta, formatDate } from '../data/jobs'

function JobTable({ jobs, onDelete }) {
  function handleDelete(job) {
    const confirmed = window.confirm(
      `Remove the application to ${job.company} for ${job.position}?`
    )
    if (confirmed) {
      onDelete(job.id)
    }
  }

  return (
    <div className="job-table-wrapper">
      <table className="job-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Position</th>
            <th>Status</th>
            <th>Date Applied</th>
            <th aria-label="Actions"></th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => {
            const status = getStatusMeta(job.status)
            return (
              <tr key={job.id} className="job-table-row">
                <td data-label="Company">{job.company}</td>
                <td data-label="Position">{job.position}</td>
                <td data-label="Status">
                  <span className={`status-badge ${status.className}`}>{status.label}</span>
                </td>
                <td data-label="Date Applied">{formatDate(job.date)}</td>
                <td data-label="" className="job-table-actions">
                  <button
                    className="job-card-delete-btn"
                    onClick={() => handleDelete(job)}
                    aria-label={`Delete application to ${job.company}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default JobTable
