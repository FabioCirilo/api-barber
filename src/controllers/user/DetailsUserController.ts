import type { Request, Response } from 'express'
import { DetailsUserServices } from '../../services/user/DetailsUserServices.js'

class DetailsUserController {
  async handle(req: Request, res: Response) {
    const user_id = req.user_id

    const detailsUser = new DetailsUserServices()

    const user = await detailsUser.execute({ user_id })

    return res.json(user)
  }
}

export { DetailsUserController }
