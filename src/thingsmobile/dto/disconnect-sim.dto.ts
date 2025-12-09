import { IsString } from 'class-validator';
import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';

export class DisconnectSimDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
}
