import { Router } from 'express';
import { usersController } from '../users/usersController.js'

var usersRouter = Router();

usersRouter.get('/users', usersController);

export default usersRouter;
