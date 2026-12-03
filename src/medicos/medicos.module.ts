import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MedicosController } from './medicos.controller';
import { MedicosService } from './medicos.service';
import { Medico, MedicoSchema } from './schemas/medicos.schema';
// 🔹 Importação do ConsultaSchema para validação de integridade referencial no DELETE (Etapa 4)
import { Consulta, ConsultaSchema } from '../consulta/schemas/consulta.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Medico.name, schema: MedicoSchema },
      { name: Consulta.name, schema: ConsultaSchema }, // Permite verificar se o médico tem consultas vinculadas antes de excluir
    ]),
  ],
  controllers: [MedicosController],
  providers: [MedicosService],
  exports: [MedicosService], // Exporta o service caso outro módulo precise dele
})
export class MedicosModule {}
