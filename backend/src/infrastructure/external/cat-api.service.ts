import axios, { AxiosInstance } from 'axios';
import { ICatApiService } from '../../domain/services/cat-api.service';
import { Breed } from '../../domain/entities/breed.entity';
import { CatImage } from '../../domain/entities/cat-image.entity';

export class CatApiServiceImpl implements ICatApiService {
  private client: AxiosInstance;

  constructor(apiKey: string) {
    this.client = axios.create({
      baseURL: 'https://api.thecatapi.com/v1',
      headers: { 'x-api-key': apiKey },
    });
  }

  async getBreeds(): Promise<Breed[]> {
    const { data } = await this.client.get<Breed[]>('/breeds');
    return data;
  }

  async getBreedById(breedId: string): Promise<Breed | null> {
    try {
      const { data } = await this.client.get<Breed>(`/breeds/${breedId}`);
      return data;
    } catch {
      return null;
    }
  }

  async searchBreeds(query: string): Promise<Breed[]> {
    const { data } = await this.client.get<Breed[]>('/breeds/search', {
      params: { q: query },
    });
    return data;
  }

  async getImagesByBreedId(
    breedId: string,
    limit: number = 10,
  ): Promise<CatImage[]> {
    const { data } = await this.client.get<CatImage[]>('/images/search', {
      params: { breed_ids: breedId, limit },
    });
    return data;
  }
}
