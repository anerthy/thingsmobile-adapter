import { Controller, Get, Post, Body } from '@nestjs/common';
import { ThingsmobileService } from './thingsmobile.service';
import { GetSimListLiteThingsmobileDto } from './dto/get-sim-list-lite-thingsmobile.dto';
import { UpdateSimNameThingsmobileDto } from './dto/update-sim-name.thingsmobile.dto';
import { ActivateSimThingsmobileDto } from './dto/activate-sim.thingsmobile.dto';

@Controller('thingsmobile')
export class ThingsmobileController {
  constructor(private readonly thingsmobileService: ThingsmobileService) {}

  @Post('activateSim')
  activateSim(@Body() activateSimThingsmobileDto: ActivateSimThingsmobileDto) {
    return this.thingsmobileService.activateSim(activateSimThingsmobileDto);
  }

  @Post('simListLite')
  getSimListLite(
    @Body() getSimListLiteThingsmobileDto: GetSimListLiteThingsmobileDto,
  ) {
    return this.thingsmobileService.getSimListLite(
      getSimListLiteThingsmobileDto,
    );
  }

  @Post('updateSimName')
  updateSimName(
    @Body() updateSimNameThingsmobileDto: UpdateSimNameThingsmobileDto,
  ) {
    return this.thingsmobileService.updateSimName(updateSimNameThingsmobileDto);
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
  health() {
    return this.thingsmobileService.health();
  }
}
