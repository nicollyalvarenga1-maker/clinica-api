
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Consulta, ConsultaSchema } from './schemas/consulta.schema';
import { ConsultaService } from './consulta.service';
import { ConsultaController } from './consulta.controller';

import {
  Paciente,
  PacienteSchema,
} from '../pacientes/schemas/pacientes.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Consulta.name, schema: ConsultaSchema },
      { name: Paciente.name, schema: PacienteSchema },
    ]),
  ],
  controllers: [ConsultaController],
  providers: [ConsultaService],
})
export class ConsultaModule {}
