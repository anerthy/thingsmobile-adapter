import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsNumber, IsString, Max } from 'class-validator';

export class RechargeSimDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
  @IsNumber()
  @Max(1000, { message: 'Amount cannot exceed 1000 MB' })
  amount: number;
}
