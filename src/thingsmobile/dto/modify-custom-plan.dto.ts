import { IsString } from 'class-validator';
import { CreateCustomPlanDto } from './create-custom-plan.dto';

export class ModifyCustomPlanDto extends CreateCustomPlanDto {
  @IsString()
  id: string;
}
