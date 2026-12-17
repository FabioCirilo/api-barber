import prismaClient from '../../prisma/index.js'

interface ScheduleRequest {
  user_id: string
}

class ListScheduleServices {
  async execute({ user_id }: ScheduleRequest) {
    const schedule = await prismaClient.service.findMany({
      where: {
        userId: user_id
      },
      select: {
        id: true,
        customer: true,
        haircutId: true
      }
    })

    return schedule
  }
}

export { ListScheduleServices }
