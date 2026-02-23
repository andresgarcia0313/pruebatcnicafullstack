import { RegisterUseCase } from '../../application/use-cases/users/register.use-case';
import { IUserRepository } from '../../domain/repositories/user.repository';
import { IHashService } from '../../domain/services/hash.service';
import { ConflictError } from '../../domain/errors/domain-error';

describe('RegisterUseCase', () => {
  let useCase: RegisterUseCase;
  let userRepo: jest.Mocked<IUserRepository>;
  let hashService: jest.Mocked<IHashService>;

  beforeEach(() => {
    userRepo = { findByEmail: jest.fn(), create: jest.fn() };
    hashService = { hash: jest.fn(), compare: jest.fn() };
    useCase = new RegisterUseCase(userRepo, hashService);
  });

  it('should register new user successfully', async () => {
    userRepo.findByEmail.mockResolvedValue(null);
    hashService.hash.mockResolvedValue('hashed_pw');
    userRepo.create.mockResolvedValue({
      id: '1',
      email: 'new@test.com',
      password: 'hashed_pw',
      nombre: 'Nuevo',
    });

    const result = await useCase.execute({
      email: 'new@test.com',
      password: '123456',
      nombre: 'Nuevo',
    });

    expect(result.email).toBe('new@test.com');
    expect((result as any).password).toBeUndefined();
    expect(hashService.hash).toHaveBeenCalledWith('123456');
  });

  it('should throw ConflictError if email exists', async () => {
    userRepo.findByEmail.mockResolvedValue({
      id: '1',
      email: 'exists@test.com',
      password: 'h',
      nombre: 'X',
    });

    await expect(
      useCase.execute({
        email: 'exists@test.com',
        password: '123456',
        nombre: 'X',
      }),
    ).rejects.toThrow(ConflictError);
  });
});
