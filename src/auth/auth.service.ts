import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  login(username: string, password: string): { access_token: string } {
    try {
      if (
        username !== process.env.AUTH_USER ||
        password !== process.env.AUTH_PASS
      ) {
        throw new UnauthorizedException('Invalid credentials');
      }
      const payload = { username };
      return {
        access_token: this.jwtService.sign(payload),
      };
    } catch (error) {
      throw new BadRequestException(error.message || 'Failed to update user');
    }
  }
}
