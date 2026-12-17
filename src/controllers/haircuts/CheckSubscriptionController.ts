import type { Request, Response } from 'express'
import { CheckSubscriptionServices } from '../../services/haircuts/CheckSubscriptionServices.js'

class CheckSubscriptionController {
  async handle(req: Request, res: Response) {
    const user_id = req.user_id

    const checkSubscription = new CheckSubscriptionServices()

    const subscription = await checkSubscription.execute({ user_id })

    return res.json(subscription)
  }
}

export { CheckSubscriptionController }
