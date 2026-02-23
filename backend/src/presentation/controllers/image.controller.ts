import { Request, Response, NextFunction } from 'express';
import { GetImagesByBreedUseCase } from '../../application/use-cases/images/get-images-by-breed.use-case';

export class ImageController {
  constructor(private getImagesByBreedUC: GetImagesByBreedUseCase) {}

  getByBreedId = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const images = await this.getImagesByBreedUC.execute(
        req.query.breed_id as string,
        req.query.limit ? Number(req.query.limit) : undefined,
      );
      res.json(images);
    } catch (err) {
      next(err);
    }
  };
}
