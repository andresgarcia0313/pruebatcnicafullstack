import { Router } from 'express';
import { UserController } from '../controllers/user.controller';

export function userRoutes(controller: UserController): Router {
  const router = Router();

  router.get('/login', controller.login);
  router.get('/register', controller.register);

  return router;
}
