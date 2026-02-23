import { LoginUseCase } from '../../application/use-cases/users/login.use-case';
import { IUserRepository } from '../../domain/repositories/user.repository';
import { IHashService } from '../../domain/services/hash.service';
import { AuthError } from '../../domain/errors/domain-error';

describe('LoginUseCase', () => {
  let useCase: LoginUseCase;
  let userRepo: jest.Mocked<IUserRepository>;
  let hashService: jest.Mocked<IHashService>;

  const mockUser = {
    id: '1',
    email: 'test@test.com',
    password: 'hashed',
    nombre: 'Test',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    userRepo = { findByEmail: jest.fn(), create: jest.fn() };
    hashService = { hash: jest.fn(), compare: jest.fn() };
    useCase = new LoginUseCase(userRepo, hashService, 'test-secret');
  });

  it('should return user and token on valid credentials', async () => {
    userRepo.findByEmail.mockResolvedValue(mockUser);
    hashService.compare.mockResolvedValue(true);

    const result = await useCase.execute({
      email: 'test@test.com',
      password: '123456',
    });

    expect(result.user.email).toBe('test@test.com');
    expect(result.token).toBeDefined();
    expect((result.user as any).password).toBeUndefined();
  });

  it('should throw AuthError when user not found', async () => {
    userRepo.findByEmail.mockResolvedValue(null);

    await expect(
      useCase.execute({ email: 'x@x.com', password: '123456' }),
    ).rejects.toThrow(AuthError);
  });

  it('should throw AuthError on wrong password', async () => {
    userRepo.findByEmail.mockResolvedValue(mockUser);
    hashService.compare.mockResolvedValue(false);

    await expect(
      useCase.execute({ email: 'test@test.com', password: 'wrong' }),
    ).rejects.toThrow(AuthError);
  });
});
