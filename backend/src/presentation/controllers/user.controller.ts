import { Request, Response, NextFunction } from 'express';
import { LoginUseCase } from '../../application/use-cases/users/login.use-case';
import { RegisterUseCase } from '../../application/use-cases/users/register.use-case';
import { loginSchema } from '../../application/dtos/login.dto';
import { registerSchema } from '../../application/dtos/register.dto';

export class UserController {
  constructor(
    private loginUC: LoginUseCase,
    private registerUC: RegisterUseCase,
  ) {}

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = loginSchema.parse(req.query);
      const result = await this.loginUC.execute(dto);
      res.json(result);
    } catch (err) {
      next(err);
    }
  };

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto = registerSchema.parse(req.query);
      const user = await this.registerUC.execute(dto);
      res.status(201).json(user);
    } catch (err) {
      next(err);
    }
  };
}
