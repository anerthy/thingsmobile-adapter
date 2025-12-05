import { Test, TestingModule } from '@nestjs/testing';
import { ThingsmobileService } from './thingsmobile.service';

describe('ThingsmobileService', () => {
  let service: ThingsmobileService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ThingsmobileService],
    }).compile();

    service = module.get<ThingsmobileService>(ThingsmobileService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
