import type { Request, Response } from 'express'
import { DetailsUserServices } from '../../services/user/DetailsUserServices.js'

class DetailsUserController {
  async handle(req: Request, res: Response) {
    const detailsUser = new DetailsUserServices()

    const user = await detailsUser.execute()

    return res.json(user)
  }
}

export { DetailsUserController }
