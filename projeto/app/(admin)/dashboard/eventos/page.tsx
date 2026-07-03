import { getEventos } from '@/lib/eventActions'
import { EventosClient } from './EventosClient'

export default async function Page() {
  const eventos = await getEventos()
  // Aqui a gente passa os dados que já existem para o componente que tem o botão
  return <EventosClient initialEventos={eventos} />
}