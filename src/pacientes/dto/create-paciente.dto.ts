
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  IsEnum,
} from 'class-validator';

export class CreatePacienteDto {
  @IsString()
  @IsNotEmpty()
  cpf: string;

  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsNumber()
  @Min(0)
  idade: number;

  @IsEnum(['Particular', 'Unimed', 'Bradesco', 'SUS'])
  convenio: string;
}
