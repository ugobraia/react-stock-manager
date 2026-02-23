export default function DashboardStats ({text, value}) {
  return (
    <div className="dashboard-stats">
      <p>{text}</p>
      <h2>{value}</h2>
    </div>
  )
}