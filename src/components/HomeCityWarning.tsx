import { routeDestination } from '../game/homeCity.ts'

// Shown under the "starting city" field when the typed city is already a stop of the trip.

export default function HomeCityWarning({ name }: { name: string }) {
  const city = routeDestination(name)
  if (!city) return null
  return (
    <p className="warning" role="alert">
      📍 <strong>{city.name}</strong> já é um dos destinos da viagem! Digite um bairro de {city.name} ou escolha outra cidade como ponto de partida.
    </p>
  )
}
