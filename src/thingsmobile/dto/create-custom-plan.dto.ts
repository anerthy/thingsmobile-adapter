import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsBoolean, IsNumber, IsString } from 'class-validator';

export class CreateCustomPlanDto extends CredentialsThingsmobileDto {
  @IsString()
  name: string;
  @IsBoolean()
  simAutorechargeEnabled: boolean;
  @IsNumber()
  simAutorechargeCreditThreshold: number;
  @IsNumber()
  simAutorechargeAmount: number;
}
