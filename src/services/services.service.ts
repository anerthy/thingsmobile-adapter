import { Injectable, NotFoundException } from '@nestjs/common';
import { PayServiceDto } from './dto/pay-service.dto';
import MOCK_SERVICES from './data/services.json';

@Injectable()
export class ServicesService {
  findAll() {
    return Object.values(MOCK_SERVICES.services);
  }

  findService(provider: string, providerServiceId: string) {
    const service = MOCK_SERVICES.services.find(
      (s) => s.provider.code === provider && s.id === providerServiceId,
    );
    if (service) {
      return service;
    }
    throw new NotFoundException(`Service ${providerServiceId} not found`);
  }

  getBillingInfo(provider: string, providerServiceId: string) {
    const service = MOCK_SERVICES.services.find(
      (s) => s.provider.code === provider && s.id === providerServiceId,
    );
    if (service) {
      return service.pendingBills;
    }
    throw new NotFoundException(`Service ${providerServiceId} not found`);
  }

  payService(
    provider: string,
    providerServiceId: string,
    payServiceDto: PayServiceDto,
  ) {
    const service = MOCK_SERVICES.services.find(
      (s) => s.provider.code === provider && s.id === providerServiceId,
    );
    if (service) {
      // Here you would normally process the payment using the details in payServiceDto
      return {
        message: `Payment of ${payServiceDto.amount} ${payServiceDto.currency} for service ${providerServiceId} at provider ${provider} has been processed successfully.`,
        paymentDetails: payServiceDto,
      };
    }
  }
}
