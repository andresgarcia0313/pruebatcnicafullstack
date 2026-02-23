import { SearchBreedsUseCase } from '../../application/use-cases/breeds/search-breeds.use-case';
import { ICatApiService } from '../../domain/services/cat-api.service';
import { ValidationError } from '../../domain/errors/domain-error';

describe('SearchBreedsUseCase', () => {
  let useCase: SearchBreedsUseCase;
  let catApiService: jest.Mocked<ICatApiService>;

  beforeEach(() => {
    catApiService = {
      getBreeds: jest.fn(),
      getBreedById: jest.fn(),
      searchBreeds: jest.fn().mockResolvedValue([]),
      getImagesByBreedId: jest.fn(),
    };
    useCase = new SearchBreedsUseCase(catApiService);
  });

  it('should search breeds with valid query', async () => {
    await useCase.execute('bengal');

    expect(catApiService.searchBreeds).toHaveBeenCalledWith('bengal');
  });

  it('should throw ValidationError for empty query', async () => {
    await expect(useCase.execute('')).rejects.toThrow(ValidationError);
  });

  it('should trim whitespace from query', async () => {
    await useCase.execute('  bengal  ');

    expect(catApiService.searchBreeds).toHaveBeenCalledWith('bengal');
  });
});
