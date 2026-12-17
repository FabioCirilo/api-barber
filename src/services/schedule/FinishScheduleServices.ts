import prismaClient from '../../prisma/index.js'

interface FinishScheduleRequest {
  schedule_id: string
}

class FinishScheduleServices {
  async execute({ schedule_id }: FinishScheduleRequest) {
    const schedule = await prismaClient.service.delete({
      where: {
        id: schedule_id
      }
    })

    return schedule
  }
}

export { FinishScheduleServices }
