import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsString } from 'class-validator';

export class BlockSimDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
}
