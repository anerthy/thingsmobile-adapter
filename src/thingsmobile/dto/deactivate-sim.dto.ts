import { IsString } from 'class-validator';
import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';

export class DeactivateSimDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
}
