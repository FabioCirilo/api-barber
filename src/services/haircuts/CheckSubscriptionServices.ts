import prismaClient from '../../prisma/index.js'

interface CheckSubscription {
  user_id: string
}

class CheckSubscriptionServices {
  async execute({ user_id }: CheckSubscription) {
    const status = await prismaClient.user.findFirst({
      where: {
        id: user_id
      },
      select: {
        subscriptions: {
          select: {
            id: true,
            status: true
          }
        }
      }
    })

    return status
  }
}

export { CheckSubscriptionServices }
