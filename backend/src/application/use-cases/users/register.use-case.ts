import { IUserRepository } from '../../../domain/repositories/user.repository';
import { IHashService } from '../../../domain/services/hash.service';
import { ConflictError } from '../../../domain/errors/domain-error';
import { RegisterDto } from '../../dtos/register.dto';
import { UserWithoutPassword } from '../../../domain/entities/user.entity';

export class RegisterUseCase {
  constructor(
    private userRepository: IUserRepository,
    private hashService: IHashService,
  ) {}

  async execute(dto: RegisterDto): Promise<UserWithoutPassword> {
    const existing = await this.userRepository.findByEmail(dto.email);
    if (existing) {
      throw new ConflictError('El email ya está registrado');
    }

    const hashedPassword = await this.hashService.hash(dto.password);

    const user = await this.userRepository.create({
      email: dto.email,
      password: hashedPassword,
      nombre: dto.nombre,
    });

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
