import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';

export type PacienteDocument = HydratedDocument<Paciente>;

@Schema({ collection: 'Pacientes', timestamps: true })
export class Paciente extends Document {
  @Prop({ required: true, unique: true, trim: true })
  cpf: string;

  @Prop({ required: true, trim: true })
  nome: string;

  @Prop({ required: true, min: 0 })
  idade: number;

  @Prop({
    type: String,
    enum: ['Particular', 'Unimed', 'Bradesco', 'SUS'],
    default: 'Particular',
  })
  convenio: string;

  @Prop({ type: Boolean, default: true })
  ativo: boolean;

  // 🔹 NOVO CAMPO DA ETAPA 1
  @Prop({ type: Number, default: 0, min: 0 })
  totalConsultasRealizadas: number;
}

export const PacienteSchema = SchemaFactory.createForClass(Paciente);