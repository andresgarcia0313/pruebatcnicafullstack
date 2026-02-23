import { Request, Response, NextFunction } from 'express';
import { GetBreedsUseCase } from '../../application/use-cases/breeds/get-breeds.use-case';
import { GetBreedByIdUseCase } from '../../application/use-cases/breeds/get-breed-by-id.use-case';
import { SearchBreedsUseCase } from '../../application/use-cases/breeds/search-breeds.use-case';

export class BreedController {
  constructor(
    private getBreedsUC: GetBreedsUseCase,
    private getBreedByIdUC: GetBreedByIdUseCase,
    private searchBreedsUC: SearchBreedsUseCase,
  ) {}

  getAll = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const breeds = await this.getBreedsUC.execute();
      res.json(breeds);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const breed = await this.getBreedByIdUC.execute(
        String(req.params.breed_id),
      );
      res.json(breed);
    } catch (err) {
      next(err);
    }
  };

  search = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const breeds = await this.searchBreedsUC.execute(
        String(req.query.q || ''),
      );
      res.json(breeds);
    } catch (err) {
      next(err);
    }
  };
}
