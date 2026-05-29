import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { CatsService } from './cats/cats.service';
import { CatsController } from './cats/cats.controller';
import { CatsModule } from './cats/cats.module';
import { LOGGER } from './logger/logger.provider';
import { APP_NAME } from './config.constant';

@Module({
  imports: [TasksModule, CatsModule],
  controllers: [AppController, CatsController],
  providers: [AppService, CatsService, LOGGER, APP_NAME],
  exports: [LOGGER, APP_NAME],
})
export class AppModule {}
