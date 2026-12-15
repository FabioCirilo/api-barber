import prismaClient from '../../prisma/index.js'

interface UserRequest {
  user_id: string
}

class DetailsUserServices {
  async execute({ user_id }) {
    const user = await prismaClient.user.findFirst({
      where: {
        id: user_id
      },
      select: {
        id: true,
        name: true,
        email: true,
        endereco: true,
        subscriptions: {
          select: {
            id: true,
            priceId: true,
            status: true
          }
        }
      }
    })

    return user
  }
}

export { DetailsUserServices }
