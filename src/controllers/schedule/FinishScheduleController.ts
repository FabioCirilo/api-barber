import type { Request, Response } from 'express'
import { FinishScheduleServices } from '../../services/schedule/FinishScheduleServices.js'

class FinishScheduleController {
  async handle(req: Request, res: Response) {
    const { schedule_id } = req.body

    const finishSchedule = new FinishScheduleServices()

    const schedule = await finishSchedule.execute({ schedule_id })

    return res.send()
  }
}

export { FinishScheduleController }
