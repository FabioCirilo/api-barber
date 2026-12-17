import type { Request, Response } from 'express'
import { CreateHaircutsServices } from '../../services/haircuts/CreateHaircutsServices.js'

class CreateHaircutsController {
  async handle(req: Request, res: Response) {
    const { name, price, userId } = req.body

    const createHaircuts = new CreateHaircutsServices()

    const haircuts = await createHaircuts.execute({ name, price, userId })

    return res.json(haircuts)
  }
}

export { CreateHaircutsController }
