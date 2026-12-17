import type { Request, Response } from 'express'
import { ListScheduleServices } from '../../services/schedule/ListScheduleServices.js'

class ListScheduleController {
  async handle(req: Request, res: Response) {
    const user_id = req.user_id

    const listSchedule = new ListScheduleServices()

    const schedule = await listSchedule.execute({ user_id })

    return res.json(schedule)
  }
}

export { ListScheduleController }
