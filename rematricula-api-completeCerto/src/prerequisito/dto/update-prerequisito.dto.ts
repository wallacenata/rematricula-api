import { PartialType } from '@nestjs/swagger';
import { CreatePreRequisitoDto } from './create-prerequisito.dto';

export class UpdatePreRequisitoDto extends PartialType(CreatePreRequisitoDto) {}
