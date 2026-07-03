'use server'

import { prisma } from './prisma'
import { revalidatePath } from 'next/cache'

export async function createUser(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string

  await prisma.user.create({
    data: { name, email },
  })

  // Isso faz a página recarregar automaticamente para mostrar o novo usuário
  revalidatePath('/')
}