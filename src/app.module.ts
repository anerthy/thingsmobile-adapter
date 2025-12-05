import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ThingsmobileModule } from './thingsmobile/thingsmobile.module';

@Module({
  imports: [ThingsmobileModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
