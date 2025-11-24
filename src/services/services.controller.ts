import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ServicesService } from './services.service';

import { PayServiceDto } from './dto/pay-service.dto';

@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get()
  findAll() {
    return this.servicesService.findAll();
  }

  @Get(':provider/:id')
  queryService(@Param('provider') provider: string, @Param('id') id: string) {
    return this.servicesService.findService(provider, id);
  }

  @Get('billing/:provider/:id')
  billingInfo(@Param('provider') provider: string, @Param('id') id: string) {
    return this.servicesService.getBillingInfo(provider, id);
  }

  @Post(':provider/:id/pay')
  payService(
    @Param('provider') provider: string,
    @Param('id') id: string,
    @Body() payServiceDto: PayServiceDto,
  ) {
    return this.servicesService.payService(provider, id, payServiceDto);
  }
}
