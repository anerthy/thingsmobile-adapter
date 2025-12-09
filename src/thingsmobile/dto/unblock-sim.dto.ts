import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsString } from 'class-validator';

export class UnblockSimDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
}
