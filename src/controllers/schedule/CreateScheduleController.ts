import type { Request, Response } from 'express'
import { CreateScheduleServices } from '../../services/schedule/CreateScheduleServices.js'

class CreateScheduleController {
  async handle(req: Request, res: Response) {
    const { customer, haircut_id } = req.body
    const user_id = req.user_id

    const createSchedule = new CreateScheduleServices()

    const schedule = await createSchedule.execute({
      customer,
      user_id,
      haircut_id
    })

    return res.json(schedule)
  }
}

export { CreateScheduleController }
