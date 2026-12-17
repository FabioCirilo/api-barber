import prismaClient from '../../prisma/index.js'

interface HaircutRequest {
  user_id: string
}

class ListHaircutServices {
  async execute({ user_id }: HaircutRequest) {
    const haircut = await prismaClient.haircut.findMany({
      where: {
        userId: user_id
      },
      select: {
        name: true,
        price: true
      }
    })

    return haircut
  }
}

export { ListHaircutServices }
