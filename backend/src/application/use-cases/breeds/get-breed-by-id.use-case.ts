import { Breed } from '../../../domain/entities/breed.entity';
import { ICatApiService } from '../../../domain/services/cat-api.service';
import { NotFoundError } from '../../../domain/errors/domain-error';

export class GetBreedByIdUseCase {
  constructor(private catApiService: ICatApiService) {}

  async execute(breedId: string): Promise<Breed> {
    const breed = await this.catApiService.getBreedById(breedId);
    if (!breed) {
      throw new NotFoundError(`Raza con id '${breedId}' no encontrada`);
    }
    return breed;
  }
}
