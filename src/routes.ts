import { Router, type Request, type Response } from 'express'
import { CreateUserController } from './controllers/user/CreateUserController.js'
import { AuthUserController } from './controllers/user/AuthUserController.js'
import { DetailsUserController } from './controllers/user/DetailsUserController.js'
import isAuthenticated from './middlewares/isAuthenticated.js'
import { UpdateUserController } from './controllers/user/UpdateUserController.js'
import { CreateHaircutsController } from './controllers/haircuts/CreateHaircutsController.js'
import { ListHaircutController } from './controllers/haircuts/ListHaircutController.js'
import { UpdateHaircutController } from './controllers/haircuts/UpdateHaircutController.js'
import { CheckSubscriptionController } from './controllers/haircuts/CheckSubscriptionController.js'
import { CountHaircutController } from './controllers/haircuts/CountHaircutController.js'
import { DetailHaircutController } from './controllers/haircuts/DetailHaircutController.js'
import { CreateScheduleController } from './controllers/schedule/CreateScheduleController.js'
import { ListScheduleController } from './controllers/schedule/ListScheduleController.js'
import { FinishScheduleController } from './controllers/schedule/FinishScheduleController.js'

const router = Router()

// ! Rotas do Usuario
router.post('/signup', new CreateUserController().handle)
router.post('/signin', new AuthUserController().handle)
router.get('/me', isAuthenticated, new DetailsUserController().handle)
router.put('/users', isAuthenticated, new UpdateUserController().handle)

// ! Rotas de cortes
router.post('/haircuts', isAuthenticated, new CreateHaircutsController().handle)
router.get('/haircuts', isAuthenticated, new ListHaircutController().handle)
router.put('/haircut', isAuthenticated, new UpdateHaircutController().handle)
router.get(
  '/haircut/check',
  isAuthenticated,
  new CheckSubscriptionController().handle
)
router.get(
  '/haircut/count',
  isAuthenticated,
  new CountHaircutController().handle
)
router.get(
  '/haircut/detail',
  isAuthenticated,
  new DetailHaircutController().handle
)

// ! Rotas para cadastrar clientes / Servicos
router.post(
  '/schedules',
  isAuthenticated,
  new CreateScheduleController().handle
)
router.get('/schedules', isAuthenticated, new ListScheduleController().handle)
router.delete(
  '/schedules',
  isAuthenticated,
  new FinishScheduleController().handle
)

export { router }
