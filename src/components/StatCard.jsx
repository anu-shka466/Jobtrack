function StatCard({ label, value, icon: Icon, accent }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon stat-icon-${accent}`}>
        <Icon size={20} />
      </div>
      <div className="stat-text">
        <p className="stat-value">{value}</p>
        <p className="stat-label">{label}</p>
      </div>
    </div>
  )
}

export default StatCard
