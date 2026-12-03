
import { PartialType } from '@nestjs/mapped-types';
import { CreateMedicoDto } from './create-medicos.dto';

export class UpdateMedicoDto extends PartialType(CreateMedicoDto) {}
