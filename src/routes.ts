import { Router, type Request, type Response } from 'express'
import { CreateUserController } from './controllers/user/CreateUserController.js'
import { AuthUserController } from './controllers/user/AuthUserController.js'
import { DetailsUserController } from './controllers/user/DetailsUserController.js'
import isAuthenticated from './middlewares/isAuthenticated.js'
import { UpdateUserController } from './controllers/user/UpdateUserController.js'

const router = Router()

// ! Rotas do Usuario
router.post('/signup', new CreateUserController().handle)
router.post('/signin', new AuthUserController().handle)
router.get('/me', isAuthenticated, new DetailsUserController().handle)
router.put('/users', isAuthenticated, new UpdateUserController().handle)

export { router }
