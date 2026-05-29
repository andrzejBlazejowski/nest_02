import { Injectable } from '@nestjs/common';
import { Logger } from './logger.interface';

@Injectable()
export class FileLogger implements Logger {
  log(msg: string) {
    /* write to file */
    console.log(msg);
  }
}
