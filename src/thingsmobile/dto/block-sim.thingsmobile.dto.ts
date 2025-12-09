import { CredentialsThingsmobileDto } from './credentials-thingsmobile.dto';
import { IsString } from 'class-validator';

export class BlockSimThingsmobileDto extends CredentialsThingsmobileDto {
  @IsString()
  msisdn: string;
}
