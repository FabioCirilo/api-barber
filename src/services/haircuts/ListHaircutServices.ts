import prismaClient from '../../prisma/index.js'

interface HaircutRequest {
  user_id: string
  status: boolean | string
}

class ListHaircutServices {
  async execute({ user_id, status }: HaircutRequest) {
    const haircut = await prismaClient.haircut.findMany({
      where: {
        userId: user_id,
        status: status === 'true' ? true : false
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
