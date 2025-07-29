
import { Router } from 'express'
import userController from '../controllers/user'
const router = Router()

router.post('/usuarios', userController.create)
router.get('/usuarios', userController.read)
router.put('/usuarios/:id', userController.update)
router.delete('/usuarios/:id', userController.delete)
router.post('/login', userController.login)

export default router;
