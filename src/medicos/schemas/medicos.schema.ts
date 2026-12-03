import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MedicoDocument = Medico & Document;

@Schema({ collection: 'medicos', timestamps: true })
export class Medico extends Document {
  @Prop({ required: true, unique: true, trim: true })
  crm: string;

  @Prop({ required: true, trim: true })
  nome: string;

  @Prop({ required: true, min: 0 })
  valorConsulta: number;

  @Prop({
    required: true,
    type: String,
    enum: ['Cardiologia', 'Ortopedia', 'Pediatria', 'Clínica Geral'],
  })
  especialidade: string;

  // 🔹 NOVOS CAMPOS DA ETAPA 1
  @Prop({ type: Boolean, default: true })
  ativo: boolean;

  @Prop({ type: Boolean, default: false })
  protegido: boolean;

  @Prop({ type: Number, default: 0, min: 0 })
  totalConsultasRealizadas: number;
}

export const MedicoSchema = SchemaFactory.createForClass(Medico);