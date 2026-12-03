
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  IsIn,
} from 'class-validator';

export class CreateMedicoDto {
  @IsString()
  @IsNotEmpty()
  crm: string;

  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsNumber()
  @Min(0)
  valorConsulta: number;

  @IsIn([
    'Cardiologia',
    'Ortopedia',
    'Pediatria',
    'Clínica Geral',
  ])
  especialidade: string;
}
