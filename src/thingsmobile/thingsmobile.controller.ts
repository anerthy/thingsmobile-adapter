import { Controller, Get, Post, Body } from '@nestjs/common';
import { ThingsmobileService } from './thingsmobile.service';
import {
  ActivateSimDto,
  BlockSimDto,
  ChangeSimPlanDto,
  CreateCustomPlanDto,
  CustomPlanListDto,
  DeactivateSimDto,
  DisconnectSimDto,
  ModifyCustomPlanDto,
  RechargeSimDto,
  SimListLiteDto,
  SimStatusDto,
  UnblockSimDto,
  UpdateSimNameDto,
  UpdateSimTagDto,
} from './dto';

@Controller('thingsmobile')
export class ThingsmobileController {
  constructor(private readonly thingsmobileService: ThingsmobileService) {}

  @Get()
  health() {
    return this.thingsmobileService.health();
  }

  @Post('activateSim')
  activateSim(@Body() activateSimDto: ActivateSimDto) {
    return this.thingsmobileService.activateSim(activateSimDto);
  }

  @Post('blockSim')
  blockSim(@Body() blockSimDto: BlockSimDto) {
    return this.thingsmobileService.blockSim(blockSimDto);
  }

  @Post('changeSimPlan')
  changeSimPlan(@Body() changeSimPlanDto: ChangeSimPlanDto) {
    return this.thingsmobileService.changeSimPlan(changeSimPlanDto);
  }

  @Post('createCustomPlan')
  createCustomPlan(@Body() createCustomPlanDto: CreateCustomPlanDto) {
    return this.thingsmobileService.createCustomPlan(createCustomPlanDto);
  }

  @Post('customPlanList')
  customPlanList(@Body() customPlanListDto: CustomPlanListDto) {
    return this.thingsmobileService.customPlanList(customPlanListDto);
  }

  @Post('deactivateSim')
  deactivateSim(@Body() deactivateSimDto: DeactivateSimDto) {
    return this.thingsmobileService.deactivateSim(deactivateSimDto);
  }

  @Post('disconnectSim')
  disconnectSim(@Body() disconnectSimDto: DisconnectSimDto) {
    return this.thingsmobileService.disconnectSim(disconnectSimDto);
  }

  @Post('modifyCustomPlan')
  modifyCustomPlan(@Body() modifyCustomPlanDto: ModifyCustomPlanDto) {
    return this.thingsmobileService.modifyCustomPlan(modifyCustomPlanDto);
  }

  @Post('rechargeSim')
  rechargeSim(@Body() rechargeSimDto: RechargeSimDto) {
    return this.thingsmobileService.rechargeSim(rechargeSimDto);
  }

  @Post('simListLite')
  simListLite(@Body() simListLiteDto: SimListLiteDto) {
    return this.thingsmobileService.simListLite(simListLiteDto);
  }

  @Post('simStatus')
  simStatus(@Body() simStatusDto: SimStatusDto) {
    return this.thingsmobileService.simStatus(simStatusDto);
  }

  @Post('unblockSim')
  unblockSim(@Body() unblockSimDto: UnblockSimDto) {
    return this.thingsmobileService.unblockSim(unblockSimDto);
  }

  @Post('updateSimName')
  updateSimName(@Body() updateSimNameDto: UpdateSimNameDto) {
    return this.thingsmobileService.updateSimName(updateSimNameDto);
  }

  @Post('updateSimTag')
  updateSimTag(@Body() updateSimTagDto: UpdateSimTagDto) {
    return this.thingsmobileService.updateSimTag(updateSimTagDto);
  }
}
