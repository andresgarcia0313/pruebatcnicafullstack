import { GetBreedsUseCase } from '../../application/use-cases/breeds/get-breeds.use-case';
import { ICatApiService } from '../../domain/services/cat-api.service';
import { Breed } from '../../domain/entities/breed.entity';

const mockBreeds: Breed[] = [
  {
    id: 'abys',
    name: 'Abyssinian',
    temperament: 'Active',
    origin: 'Egypt',
    description: 'Test',
    life_span: '14 - 15',
    weight: { imperial: '7 - 10', metric: '3 - 5' },
    adaptability: 5,
    affection_level: 5,
    energy_level: 5,
    intelligence: 5,
  },
];

describe('GetBreedsUseCase', () => {
  let useCase: GetBreedsUseCase;
  let catApiService: jest.Mocked<ICatApiService>;

  beforeEach(() => {
    catApiService = {
      getBreeds: jest.fn().mockResolvedValue(mockBreeds),
      getBreedById: jest.fn(),
      searchBreeds: jest.fn(),
      getImagesByBreedId: jest.fn(),
    };
    useCase = new GetBreedsUseCase(catApiService);
  });

  it('should return all breeds', async () => {
    const result = await useCase.execute();

    expect(result).toEqual(mockBreeds);
    expect(catApiService.getBreeds).toHaveBeenCalledTimes(1);
  });
});
