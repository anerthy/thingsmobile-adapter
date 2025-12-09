import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsString } from 'class-validator';

export class UpdateSimTagDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
  @IsString()
  tag: string;
}
