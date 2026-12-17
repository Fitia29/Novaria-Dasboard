// npm run dev : démarre le serveur de test (port 3001) puis Vite, dans un seul terminal
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const chemin = (relatif) => fileURLToPath(new URL(relatif, import.meta.url))
const processus = []

function lancer(...args) {
  const enfant = spawn(process.execPath, args, { stdio: 'inherit' })
  processus.push(enfant)
  return enfant
}

function toutArreter(code = 0) {
  processus.forEach((enfant) => enfant.kill())
  process.exit(code)
}

// Toute réponse, même 401, prouve que le serveur tourne déjà dans un autre terminal
const dejaLance = await fetch('http://localhost:3001/api').then(() => true, () => false)

if (dejaLance) {
  console.log('Serveur de test déjà lancé sur le port 3001')
} else {
  lancer(chemin('../serveur/serveur.js'), chemin('../serveur/donnees.json')).on('exit', () => {
    console.error("Le serveur de test s'est arrêté : voir le message ci-dessus")
    toutArreter(1)
  })
}

lancer(chemin('./node_modules/vite/bin/vite.js'), ...process.argv.slice(2)).on('exit', (code) =>
  toutArreter(code ?? 0),
)

// Ctrl+C, arrêt demandé ou terminal fermé
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(signal, () => toutArreter())
}
