import prismaClient from '../../prisma/index.js'

interface HaircutsRequest {
  name: string
  price: number
  user_id: string
}

class CreateHaircutsServices {
  async execute({ name, price, user_id }: HaircutsRequest) {
    if (!name || !price) {
      throw new Error('Preencha os campos')
    }

    // * Verificar quantos modelos esse usuario ja tem cadastrado
    const myHaircuts = await prismaClient.haircut.count({
      where: {
        userId: user_id
      }
    })

    // * Verificar se ele e premium
    const user = await prismaClient.user.findFirst({
      where: {
        id: user_id
      },
      include: {
        subscriptions: true
      }
    })

    // * Criar validacao ou limite
    if (myHaircuts >= 4 && user?.subscriptions?.status !== 'active') {
      throw new Error('Nao autorizado')
    }

    const haircuts = await prismaClient.haircut.create({
      data: {
        name,
        price,
        userId: user_id
      },
      select: {
        id: true,
        name: true,
        price: true,
        userId: true
      }
    })

    return haircuts
  }
}

export { CreateHaircutsServices }
