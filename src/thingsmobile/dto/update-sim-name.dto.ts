import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsString } from 'class-validator';

export class UpdateSimNameDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
  @IsString()
  name: string;
}
