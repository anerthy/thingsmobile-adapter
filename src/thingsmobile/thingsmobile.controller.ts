import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ThingsmobileService } from './thingsmobile.service';
import { GetSimListLiteThingsmobileDto } from './dto/get-sim-list-lite-thingsmobile.dto';

@Controller('thingsmobile')
export class ThingsmobileController {
  constructor(private readonly thingsmobileService: ThingsmobileService) {}

  @Post('simListLite')
  getSimListLite(
    @Body() getSimListLiteThingsmobileDto: GetSimListLiteThingsmobileDto,
  ) {
    return this.thingsmobileService.getSimListLite(
      getSimListLiteThingsmobileDto,
    );
  }

  @Post('customPlanList')
  getCustomPlanList(
    @Body() getSimListLiteThingsmobileDto: GetSimListLiteThingsmobileDto,
  ) {
    return this.thingsmobileService.getCustomPlanList(
      getSimListLiteThingsmobileDto,
    );
  }

  @Get()
  findAll() {
    return this.thingsmobileService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.thingsmobileService.findOne(+id);
  }
}
