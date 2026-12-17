import type { Request, Response } from 'express'
import { CountHaircutServices } from '../../services/haircuts/CountHaircutServices.js'

class CountHaircutController {
  async handle(req: Request, res: Response) {
    const user_id = req.user_id

    const countHaircut = new CountHaircutServices()

    const haircut = await countHaircut.execute({ user_id })

    return res.json(haircut)
  }
}

export { CountHaircutController }
