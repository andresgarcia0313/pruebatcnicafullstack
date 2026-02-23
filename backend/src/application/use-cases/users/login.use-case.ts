import jwt from 'jsonwebtoken';
import { IUserRepository } from '../../../domain/repositories/user.repository';
import { IHashService } from '../../../domain/services/hash.service';
import { AuthError } from '../../../domain/errors/domain-error';
import { LoginDto } from '../../dtos/login.dto';
import { UserWithoutPassword } from '../../../domain/entities/user.entity';

interface LoginResult {
  user: UserWithoutPassword;
  token: string;
}

export class LoginUseCase {
  constructor(
    private userRepository: IUserRepository,
    private hashService: IHashService,
    private jwtSecret: string,
  ) {}

  async execute(dto: LoginDto): Promise<LoginResult> {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) throw new AuthError();

    const valid = await this.hashService.compare(dto.password, user.password);
    if (!valid) throw new AuthError();

    const token = jwt.sign(
      { id: user.id, email: user.email },
      this.jwtSecret,
      { expiresIn: '24h' },
    );

    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }
}
