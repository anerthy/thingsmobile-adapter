import { PartialType } from '@nestjs/mapped-types';
import { CreateThingsmobileDto } from './create-thingsmobile.dto';

export class UpdateThingsmobileDto extends PartialType(CreateThingsmobileDto) {}
