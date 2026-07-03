'use server'

import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth' // Agora apontando para dentro da pasta lib
import { revalidatePath, unstable_noStore as noStore } from 'next/cache'

export async function createEvent(formData: FormData) {
  // 1. Pega a sessão do usuário que está logado
  const session = await auth()

  // 2. Se não estiver logado, para a execução
  if (!session || !session.user?.id) {
    throw new Error("Você precisa estar logado para criar um evento.")
  }

  const title = formData.get('title') as string
  const date = new Date(formData.get('date') as string)
  const location = formData.get('location') as string

  // 3. Cria no banco usando o ID real do usuário da sessão
  await prisma.event.create({
    data: {
      title,
      date,
      location,
      organizerId: session.user.id, 
    },
  })

  revalidatePath('/dashboard/eventos')
}

export async function getEventos() {
  noStore()
  
  const eventos = await prisma.event.findMany({
    orderBy: { date: 'desc' }
  })
  
  return eventos.map(e => ({
    ...e,
    date: e.date.toISOString()
  }))
}