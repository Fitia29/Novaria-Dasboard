import { useSelector } from 'react-redux'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { selectParCategorie } from '../store/selectors.js'

function Statistiques() {
  const donnees = useSelector(selectParCategorie)

  return (
    <section>
      <h2>Signalements par catégorie</h2>
      <div style={{ width: '100%', height: 320 }}>
        <ResponsiveContainer>
          <BarChart data={donnees}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="categorie" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="total" fill="#555555" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default Statistiques
