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
        name: true,
        email: true,
        endereco: true
      }
    })

    return user
  }
}

export { DetailsUserServices }
