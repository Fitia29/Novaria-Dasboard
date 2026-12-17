export function depuisApi({ a_photo, signale_le, ...reste }) {
  return {
    ...reste,
    photo: a_photo,
    signaleLe: new Date(signale_le).toLocaleDateString('fr-FR'),
  }
}

export function versApi({ photo, ...reste }) {
  return { ...reste, a_photo: photo, signale_le: new Date().toISOString() }
}
