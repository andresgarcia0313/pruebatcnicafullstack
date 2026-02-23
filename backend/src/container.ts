import { env } from './infrastructure/config/env';
import { MongoUserRepository } from './infrastructure/database/repositories/mongo-user.repository';
import { CatApiServiceImpl } from './infrastructure/external/cat-api.service';
import { BcryptHashService } from './infrastructure/security/bcrypt-hash.service';
import { GetBreedsUseCase } from './application/use-cases/breeds/get-breeds.use-case';
import { GetBreedByIdUseCase } from './application/use-cases/breeds/get-breed-by-id.use-case';
import { SearchBreedsUseCase } from './application/use-cases/breeds/search-breeds.use-case';
import { GetImagesByBreedUseCase } from './application/use-cases/images/get-images-by-breed.use-case';
import { LoginUseCase } from './application/use-cases/users/login.use-case';
import { RegisterUseCase } from './application/use-cases/users/register.use-case';
import { BreedController } from './presentation/controllers/breed.controller';
import { ImageController } from './presentation/controllers/image.controller';
import { UserController } from './presentation/controllers/user.controller';

const userRepository = new MongoUserRepository();
const catApiService = new CatApiServiceImpl(env.CAT_API_KEY);
const hashService = new BcryptHashService();

const getBreedsUC = new GetBreedsUseCase(catApiService);
const getBreedByIdUC = new GetBreedByIdUseCase(catApiService);
const searchBreedsUC = new SearchBreedsUseCase(catApiService);
const getImagesByBreedUC = new GetImagesByBreedUseCase(catApiService);
const loginUC = new LoginUseCase(userRepository, hashService, env.JWT_SECRET);
const registerUC = new RegisterUseCase(userRepository, hashService);

export const controllers = {
  breedController: new BreedController(getBreedsUC, getBreedByIdUC, searchBreedsUC),
  imageController: new ImageController(getImagesByBreedUC),
  userController: new UserController(loginUC, registerUC),
};
