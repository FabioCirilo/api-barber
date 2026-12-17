import type { Request, Response } from 'express'
import { ListHaircutServices } from '../../services/haircuts/ListHaircutServices.js'

class ListHaircutController {
  async handle(req: Request, res: Response) {
    const user_id = req.user_id
    const status = req.query.status as string

    const listHaircut = new ListHaircutServices()

    const haircut = await listHaircut.execute({ user_id, status })

    return res.json(haircut)
  }
}

export { ListHaircutController }
