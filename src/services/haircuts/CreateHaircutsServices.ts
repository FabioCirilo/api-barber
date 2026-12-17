import prismaClient from '../../prisma/index.js'

interface HaircutsRequest {
  name: string
  price: number
  userId: string
}

class CreateHaircutsServices {
  async execute({ name, price, userId }: HaircutsRequest) {
    const haircuts = await prismaClient.haircut.create({
      data: {
        name,
        price,
        userId
      },
      select: {
        name: true,
        price: true,
        userId: true
      }
    })

    return haircuts
  }
}

export { CreateHaircutsServices }
