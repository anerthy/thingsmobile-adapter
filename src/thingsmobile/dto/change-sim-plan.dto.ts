import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsString } from 'class-validator';

export class ChangeSimPlanDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
  @IsString()
  customPlanId: string;
}
