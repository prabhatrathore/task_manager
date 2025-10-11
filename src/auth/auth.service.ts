import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  login(username: string, password: string): { access_token: string } {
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
  }
  
}
