import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Paciente, PacienteSchema } from './schemas/pacientes.schema';
import { PacientesService } from './pacientes.service';
import { PacientesController } from './pacientes.controller';
import { Consulta, ConsultaSchema } from '../consulta/schemas/consulta.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Paciente.name, schema: PacienteSchema },{ name: Consulta.name, schema: ConsultaSchema }]),
  ],
  controllers: [PacientesController],
  providers: [PacientesService],
})
export class PacientesModule {}