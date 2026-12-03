
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ConsultaDocument = Consulta & Document;

@Schema({ collection: 'consulta', timestamps: true })
export class Consulta extends Document {
  @Prop({ required: true, unique: true })
  codigoAtendimento: string;

  @Prop({ type: Types.ObjectId, ref: 'Paciente', required: true })
  pacienteId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Medico', required: true })
  medicoId: Types.ObjectId;

  @Prop({ required: true, min: 0 })
  valorCobrado: number;

  @Prop({
    type: String,
    enum: ['Agendada', 'Realizada', 'Cancelada'],
    default: 'Agendada',
  })
  status: string;

  @Prop({ type: String, trim: true })
  observacoesMedicas?: string;

  @Prop({ type: Date, default: null })
  deletedAt: Date | null;
}

export const ConsultaSchema = SchemaFactory.createForClass(Consulta);
