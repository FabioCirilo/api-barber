import type { Request, Response } from 'express'
import { UpdateHaircutServices } from '../../services/haircuts/UpdateHaircutServices.js'

class UpdateHaircutController {
  async handle(req: Request, res: Response) {
    const { name, price, status, haircut_id } = req.body
    const user_id = req.user_id

    const updateHaircuts = new UpdateHaircutServices()

    const haircuts = await updateHaircuts.execute({
      name,
      price,
      status,
      user_id,
      haircut_id
    })

    return res.json(haircuts)
  }
}

export { UpdateHaircutController }
