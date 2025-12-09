import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsString } from 'class-validator';

export class ActivateSimThingsmobileDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
  @IsString()
  simBarcode: string;
}
