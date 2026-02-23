import { Breed } from '../entities/breed.entity';
import { CatImage } from '../entities/cat-image.entity';

export interface ICatApiService {
  getBreeds(): Promise<Breed[]>;
  getBreedById(breedId: string): Promise<Breed | null>;
  searchBreeds(query: string): Promise<Breed[]>;
  getImagesByBreedId(breedId: string, limit?: number): Promise<CatImage[]>;
}
