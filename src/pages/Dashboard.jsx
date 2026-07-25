import { FileText, MessagesSquare, Trophy, XCircle, Plus } from 'lucide-react'
import StatCard from '../components/StatCard'
import JobCard from '../components/JobCard'
import EmptyState from '../components/EmptyState'

function Dashboard({ jobs, onAddClick, onDelete }) {
  const total = jobs.length
  const interviews = jobs.filter((job) => job.status === 'Interview').length
  const offers = jobs.filter((job) => job.status === 'Offer').length
  const rejected = jobs.filter((job) => job.status === 'Rejected').length

  // Most recent 5 applications, newest first by date
  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Good evening, Anushka 👋</h2>
          <p className="page-subtitle">
            Track your job and internship applications in one place.
          </p>
        </div>
        <button className="btn btn-primary" onClick={onAddClick}>
          <Plus size={18} />
          Add Application
        </button>
      </div>

      <div className="stat-grid">
        <StatCard label="Total Applications" value={total} icon={FileText} accent="indigo" />
        <StatCard label="Interviews" value={interviews} icon={MessagesSquare} accent="amber" />
        <StatCard label="Offers" value={offers} icon={Trophy} accent="green" />
        <StatCard label="Rejected" value={rejected} icon={XCircle} accent="red" />
      </div>

      <div className="section-card">
        <h3 className="section-title">Recent Applications</h3>

        {recentJobs.length === 0 ? (
          <EmptyState
            title="No applications yet"
            message="Start tracking your job and internship applications by adding your first one."
            actionLabel="Add Application"
            onAction={onAddClick}
          />
        ) : (
          <div className="job-card-list">
            {recentJobs.map((job) => (
              <JobCard key={job.id} job={job} onDelete={onDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
