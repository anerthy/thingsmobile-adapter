import { Module } from '@nestjs/common';
import { ThingsmobileService } from './thingsmobile.service';
import { ThingsmobileController } from './thingsmobile.controller';

@Module({
  controllers: [ThingsmobileController],
  providers: [ThingsmobileService],
})
export class ThingsmobileModule {}
