import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsString } from 'class-validator';

export class UpdateSimNameThingsmobileDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
  @IsString()
  name: string;
}
