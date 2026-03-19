import { Router } from 'express';
import { usersController, findUsersById } from '../users/usersController.js'

var usersRouter = Router();

usersRouter.get('/users/:id', findUsersById)
usersRouter.get('/users', usersController);


export default usersRouter;
