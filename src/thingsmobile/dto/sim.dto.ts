import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsString, IsOptional } from 'class-validator';

export class SimDto extends CredentialsThingsmobileDto {
  @IsOptional()
  @IsString()
  msisdn: string;

  @IsOptional()
  @IsString()
  iccid: string;
}
