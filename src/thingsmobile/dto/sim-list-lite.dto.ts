import { IsOptional, IsString } from 'class-validator';
import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';

export class SimListLiteDto extends CredentialsThingsmobileDto {
  @IsOptional()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  tag: string;

  @IsOptional()
  @IsString()
  status: string;

  @IsOptional()
  @IsString()
  page: string;

  @IsOptional()
  @IsString()
  pageSize: string;
}
