import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  createUser() {
    return 'new user created in db';
  }
}
