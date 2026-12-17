import prismaClient from '../../prisma/index.js'

interface ScheduleRequest {
  customer: string
  user_id: string
  haircut_id: string
}

class CreateScheduleServices {
  async execute({ customer, user_id, haircut_id }) {
    if (!customer || !haircut_id) {
      throw new Error('Digite os dados do registro')
    }

    const schedule = await prismaClient.service.create({
      data: {
        customer: customer,
        userId: user_id,
        haircutId: haircut_id
      }
    })

    return schedule
  }
}

export { CreateScheduleServices }
