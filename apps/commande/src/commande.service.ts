import { Injectable } from '@nestjs/common';

@Injectable()
export class CommandeService {
  getHello(): string {
    return 'Hello World!';
  }
}
