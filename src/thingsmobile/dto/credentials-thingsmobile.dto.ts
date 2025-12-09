import { IsString } from 'class-validator';

export class CredentialsThingsmobileDto {
  @IsString()
  username: string;
  @IsString()
  token: string;
}
