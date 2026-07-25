import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts'
import { TrendingUp, Percent, FileBarChart } from 'lucide-react'
import EmptyState from '../components/EmptyState'

const STATUS_COLORS = {
  Applied: '#6366F1',
  Interview: '#F59E0B',
  Offer: '#22C55E',
  Rejected: '#EF4444',
}

function Analytics({ jobs }) {
  const total = jobs.length

  // Overview data: count of jobs per status
  const statusOrder = ['Applied', 'Interview', 'Offer', 'Rejected']
  const overviewData = statusOrder.map((status) => ({
    status,
    count: jobs.filter((job) => job.status === status).length,
  }))

  // Applications grouped by month (e.g. "Jun 2026")
  const monthMap = {}
  jobs.forEach((job) => {
    const date = new Date(job.date)
    if (Number.isNaN(date.getTime())) return
    const key = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    monthMap[key] = (monthMap[key] || 0) + 1
  })
  const monthlyData = Object.entries(monthMap)
    .map(([month, count]) => ({ month, count, sortKey: new Date(month) }))
    .sort((a, b) => a.sortKey - b.sortKey)
    .map(({ month, count }) => ({ month, count }))

  const interviewCount = jobs.filter((job) => job.status === 'Interview').length
  const offerCount = jobs.filter((job) => job.status === 'Offer').length
  const interviewRate = total === 0 ? 0 : Math.round((interviewCount / total) * 100)
  const offerRate = total === 0 ? 0 : Math.round((offerCount / total) * 100)

  if (total === 0) {
    return (
      <div className="page">
        <div className="page-header">
          <div>
            <h2 className="page-title">Analytics</h2>
            <p className="page-subtitle">Insights into your job search progress.</p>
          </div>
        </div>
        <div className="section-card">
          <EmptyState
            title="Nothing to analyze yet"
            message="Add a few applications and your analytics will show up here."
          />
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Analytics</h2>
          <p className="page-subtitle">Insights into your job search progress.</p>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-icon stat-icon-indigo">
            <FileBarChart size={20} />
          </div>
          <div className="stat-text">
            <p className="stat-value">{total}</p>
            <p className="stat-label">Total Applications</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-icon-amber">
            <TrendingUp size={20} />
          </div>
          <div className="stat-text">
            <p className="stat-value">{interviewRate}%</p>
            <p className="stat-label">Interview Rate</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-icon-green">
            <Percent size={20} />
          </div>
          <div className="stat-text">
            <p className="stat-value">{offerRate}%</p>
            <p className="stat-label">Offer Rate</p>
          </div>
        </div>
      </div>

      <div className="chart-grid">
        <div className="section-card">
          <h3 className="section-title">Application Overview</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={overviewData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="status" stroke="#64748B" fontSize={13} />
                <YAxis stroke="#64748B" fontSize={13} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0' }}
                  cursor={{ fill: '#F8FAFC' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {overviewData.map((entry) => (
                    <Cell key={entry.status} fill={STATUS_COLORS[entry.status]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="section-card">
          <h3 className="section-title">Applications by Month</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="month" stroke="#64748B" fontSize={13} />
                <YAxis stroke="#64748B" fontSize={13} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0' }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="count"
                  name="Applications"
                  stroke="#6366F1"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#6366F1' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
