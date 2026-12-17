import prismaClient from '../../prisma/index.js'

interface ScheduleRequest {
  user_id: string
}

class ListScheduleServices {
  async execute({ user_id }: ScheduleRequest) {
    const schedule = await prismaClient.service.findMany({
      where: {
        userId: user_id
      }
    })

    return schedule
  }
}

export { ListScheduleServices }
