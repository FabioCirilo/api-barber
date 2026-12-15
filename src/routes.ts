import { Router, type Request, type Response } from 'express'
import { CreateUserController } from './controllers/user/CreateUserController.js'

const router = Router()

// ! Rotas do Usuario
router.post('/user', new CreateUserController().handle)

export { router }
