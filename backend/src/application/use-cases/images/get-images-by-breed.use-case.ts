import { CatImage } from '../../../domain/entities/cat-image.entity';
import { ICatApiService } from '../../../domain/services/cat-api.service';
import { ValidationError } from '../../../domain/errors/domain-error';

export class GetImagesByBreedUseCase {
  constructor(private catApiService: ICatApiService) {}

  async execute(breedId: string, limit?: number): Promise<CatImage[]> {
    if (!breedId || breedId.trim().length === 0) {
      throw new ValidationError('Parámetro "breed_id" requerido');
    }
    return this.catApiService.getImagesByBreedId(breedId.trim(), limit);
  }
}
