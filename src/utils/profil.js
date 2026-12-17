export function mesurer(id, phase, duree) {
  if (import.meta.env.DEV) {
    console.log('[profil]', id, phase, duree.toFixed(1) + ' ms')
  }
}
