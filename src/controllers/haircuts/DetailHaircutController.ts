import type { Request, Response } from 'express'
import { DetailHaircutServices } from '../../services/haircuts/DetailHaircutServices.js'

class DetailHaircutController {
  async handle(req: Request, res: Response) {
    const haircut_id = req.query.haircut_id as string

    const detailHaircut = new DetailHaircutServices()

    const haircut = await detailHaircut.execute({ haircut_id })

    return res.json(haircut)
  }
}

export { DetailHaircutController }
