import { Router, type Request, type Response } from 'express'
import { CreateUserController } from './controllers/user/CreateUserController.js'

const router = Router()

router.get('/user', CreateUserController.prototype.handle)

export { router }
