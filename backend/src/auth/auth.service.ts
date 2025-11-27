import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { AuthResponse, JwtPayload } from './dto/auth-response.dto';

interface User {
  id: number;
  email: string;
  name: string;
  password: string;
}

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  // Mock users - in production, this would come from a database
  private readonly users: User[] = [
    {
      id: 1,
      email: 'admin@example.com',
      password: '$2b$10$9K.3Dny6H/d9YtWKc.Hq8eOLJTgQZvD8g3FJ1QdYLZN8Xj.5YQ8l.',
      name: 'Administrator',
    },
    {
      id: 2,
      email: 'operator@company.com',
      password: '$2b$10$9K.3Dny6H/d9YtWKc.Hq8eOLJTgQZvD8g3FJ1QdYLZN8Xj.5YQ8l.',
      name: 'Machine Operator',
    },
  ];

  validateUser(
    email: string,
    _password: string,
  ): Omit<User, 'password'> | null {
    const user = this.users.find((u) => u.email === email);
    if (user && _password === 'password123') {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  login(loginDto: LoginDto): AuthResponse {
    const user = this.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload: JwtPayload = {
      email: user.email,
      sub: user.id,
      name: user.name,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }

  // Helper method to hash passwords (for testing purposes)
  async hashPassword(password: string): Promise<string> {
    const saltOrRounds = 10;
    return await bcrypt.hash(password, saltOrRounds);
  }
}
