import { Router } from 'express';
import { ImageController } from '../controllers/image.controller';

export function imageRoutes(controller: ImageController): Router {
  const router = Router();

  router.get('/', controller.getByBreedId);

  return router;
}
