import prismaClient from '../../prisma/index.js'

interface CountHaircut {
  user_id: string
}

class CountHaircutServices {
  async execute({ user_id }) {
    const count = await prismaClient.haircut.count({
      where: {
        userId: user_id
      }
    })

    return count
  }
}

export { CountHaircutServices }
