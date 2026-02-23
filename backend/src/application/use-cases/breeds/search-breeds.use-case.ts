import { Breed } from '../../../domain/entities/breed.entity';
import { ICatApiService } from '../../../domain/services/cat-api.service';
import { ValidationError } from '../../../domain/errors/domain-error';

export class SearchBreedsUseCase {
  constructor(private catApiService: ICatApiService) {}

  async execute(query: string): Promise<Breed[]> {
    if (!query || query.trim().length === 0) {
      throw new ValidationError('Parámetro de búsqueda "q" requerido');
    }
    return this.catApiService.searchBreeds(query.trim());
  }
}
