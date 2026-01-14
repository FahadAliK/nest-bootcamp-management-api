import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}
  register() {
    /**
     * 1. check if already exists in db.
     * 2. create a jwt token and send response.
     * 3. we need jwtService and a userService.
     */
    console.log(this.userService.createUser());
    return 'fahad';
  }
}
