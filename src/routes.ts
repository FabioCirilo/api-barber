import { Router, type Request, type Response } from 'express'
import { CreateUserController } from './controllers/user/CreateUserController.js'
import { AuthUserController } from './controllers/user/AuthUserController.js'
import { DetailsUserController } from './controllers/user/DetailsUserController.js'
import isAuthenticated from './middlewares/isAuthenticated.js'

const router = Router()

// ! Rotas do Usuario
router.post('/signup', new CreateUserController().handle)
router.post('/signin', new AuthUserController().handle)
router.get('/me', isAuthenticated, new DetailsUserController().handle)

export { router }
