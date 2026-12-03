import { Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class FilterPacienteDto {
  @IsOptional()
  @IsIn(['Particular', 'Unimed', 'Bradesco', 'SUS'])
  convenio?: string;

  @IsOptional()
  @IsString()
  nome?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number;

  @IsOptional()
  @IsIn(['cpf', 'nome', 'createdAt'])
  sortBy?: 'cpf' | 'nome' | 'createdAt';

  @IsOptional()
  @IsIn(['cpf', 'nome', 'createdAt'])
  sort?: 'cpf' | 'nome' | 'createdAt';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc';
}