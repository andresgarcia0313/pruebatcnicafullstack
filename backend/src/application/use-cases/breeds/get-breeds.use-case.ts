import { Breed } from '../../../domain/entities/breed.entity';
import { ICatApiService } from '../../../domain/services/cat-api.service';

export class GetBreedsUseCase {
  constructor(private catApiService: ICatApiService) {}

  async execute(): Promise<Breed[]> {
    return this.catApiService.getBreeds();
  }
}
