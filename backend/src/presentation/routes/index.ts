import { Router } from 'express';
import { breedRoutes } from './breed.routes';
import { imageRoutes } from './image.routes';
import { userRoutes } from './user.routes';
import { BreedController } from '../controllers/breed.controller';
import { ImageController } from '../controllers/image.controller';
import { UserController } from '../controllers/user.controller';

interface Controllers {
  breedController: BreedController;
  imageController: ImageController;
  userController: UserController;
}

export function setupRoutes(controllers: Controllers): Router {
  const router = Router();

  router.use('/breeds', breedRoutes(controllers.breedController));
  router.use('/imagesbybreedid', imageRoutes(controllers.imageController));
  router.use('/', userRoutes(controllers.userController));

  return router;
}
