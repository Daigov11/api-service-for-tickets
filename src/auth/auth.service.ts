import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  private demoUser = {
    id: 1,
    email: 'admin@timanager.com',
    password: 'Admin123',
    name: 'System Admin',
    role: 'admin',
  };

  async login(loginDto: LoginDto) {
    const isValidUser =
      loginDto.email === this.demoUser.email &&
      loginDto.password === this.demoUser.password;

    if (!isValidUser) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = {
      sub: this.demoUser.id,
      email: this.demoUser.email,
      name: this.demoUser.name,
      role: this.demoUser.role,
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      user: {
        id: this.demoUser.id,
        email: this.demoUser.email,
        name: this.demoUser.name,
        role: this.demoUser.role,
      },
    };
  }

  async verifyToken(token: string) {
    return this.jwtService.verifyAsync(token);
  }
}