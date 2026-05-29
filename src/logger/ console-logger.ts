import { Injectable } from '@nestjs/common';
import { Logger } from './logger.interface';

@Injectable()
export class ConsoleLogger implements Logger {
  log(msg: string) {
    console.log(msg);
  }
}
