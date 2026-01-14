import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  register() {
    /**
     * 1. check if already exists in db.
     * 2. create a jwt token and send response.
     * 3. we need jwtService and a userService.
     */
    return 'fahad';
  }
}
