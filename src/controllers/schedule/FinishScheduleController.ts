import type { Request, Response } from 'express'
import { FinishScheduleServices } from '../../services/schedule/FinishScheduleServices.js'

class FinishScheduleController {
  async handle(req: Request, res: Response) {
    const schedule_id = req.query.schedule_id as string
    const user_id = req.user_id

    const finishSchedule = new FinishScheduleServices()

    const schedule = await finishSchedule.execute({ schedule_id, user_id })

    return res.json(schedule)
  }
}

export { FinishScheduleController }
