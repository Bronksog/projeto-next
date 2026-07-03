import { prisma } from './lib/prisma.ts'

async function main() {
  const usuario = await prisma.user.create({
    data: {
      name: 'Guilherme',
      email: 'guilherme@teste.com',
    },
  })
  console.log('Usuário criado:', usuario)
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect())