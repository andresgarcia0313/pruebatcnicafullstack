import { Router } from 'express';
import { BreedController } from '../controllers/breed.controller';

export function breedRoutes(controller: BreedController): Router {
  const router = Router();

  router.get('/search', controller.search);
  router.get('/:breed_id', controller.getById);
  router.get('/', controller.getAll);

  return router;
}
