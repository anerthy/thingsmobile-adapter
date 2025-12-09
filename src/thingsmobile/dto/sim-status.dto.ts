import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsString } from 'class-validator';

export class SimStatusDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
}
