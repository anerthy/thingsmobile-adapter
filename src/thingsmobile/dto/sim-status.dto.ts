import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class SimStatusDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  page: string;

  @IsOptional()
  @IsNumber()
  @Max(2000)
  pageSize: string;
}
