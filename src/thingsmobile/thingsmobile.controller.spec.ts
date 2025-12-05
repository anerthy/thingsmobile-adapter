import { Test, TestingModule } from '@nestjs/testing';
import { ThingsmobileController } from './thingsmobile.controller';
import { ThingsmobileService } from './thingsmobile.service';

describe('ThingsmobileController', () => {
  let controller: ThingsmobileController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ThingsmobileController],
      providers: [ThingsmobileService],
    }).compile();

    controller = module.get<ThingsmobileController>(ThingsmobileController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
