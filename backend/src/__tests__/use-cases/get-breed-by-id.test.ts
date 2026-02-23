import { GetBreedByIdUseCase } from '../../application/use-cases/breeds/get-breed-by-id.use-case';
import { ICatApiService } from '../../domain/services/cat-api.service';
import { NotFoundError } from '../../domain/errors/domain-error';

describe('GetBreedByIdUseCase', () => {
  let useCase: GetBreedByIdUseCase;
  let catApiService: jest.Mocked<ICatApiService>;

  beforeEach(() => {
    catApiService = {
      getBreeds: jest.fn(),
      getBreedById: jest.fn(),
      searchBreeds: jest.fn(),
      getImagesByBreedId: jest.fn(),
    };
    useCase = new GetBreedByIdUseCase(catApiService);
  });

  it('should return breed when found', async () => {
    const breed = { id: 'abys', name: 'Abyssinian' };
    catApiService.getBreedById.mockResolvedValue(breed as any);

    const result = await useCase.execute('abys');

    expect(result).toEqual(breed);
    expect(catApiService.getBreedById).toHaveBeenCalledWith('abys');
  });

  it('should throw NotFoundError when breed not found', async () => {
    catApiService.getBreedById.mockResolvedValue(null);

    await expect(useCase.execute('invalid')).rejects.toThrow(NotFoundError);
  });
});
