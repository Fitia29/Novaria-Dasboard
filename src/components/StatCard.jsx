function StatCard({ libelle, valeur }) {
  return (
    <div className="stat">
      <p className="stat-valeur">{valeur}</p>
      <p className="stat-libelle">{libelle}</p>
    </div>
  )
}

export default StatCard
