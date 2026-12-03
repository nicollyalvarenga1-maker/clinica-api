import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsMongoId,
  IsOptional,
  IsIn,
  Min,
} from 'class-validator';

export class CreateConsultaDto {
  @IsString()
  @IsNotEmpty()
  codigoAtendimento: string;

  @IsMongoId()
  pacienteId: string;

  @IsMongoId()
  medicoId: string;

  @IsNumber()
  @Min(0)
  valorCobrado: number;

  @IsOptional()
  @IsIn(['Agendada', 'Realizada', 'Cancelada'])
  status?: string;

  @IsOptional()
  @IsString()
  observacoesMedicas?: string;
}