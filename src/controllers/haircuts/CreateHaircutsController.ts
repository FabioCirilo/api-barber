import type { Request, Response } from 'express'
import { CreateHaircutsServices } from '../../services/haircuts/CreateHaircutsServices.js'

class CreateHaircutsController {
  async handle(req: Request, res: Response) {
    const { name, price } = req.body
    const user_id = req.user_id as string

    const createHaircuts = new CreateHaircutsServices()

    const haircuts = await createHaircuts.execute({ name, price, user_id })

    return res.json(haircuts)
  }
}

export { CreateHaircutsController }
