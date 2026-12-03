import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Consulta } from './schemas/consulta.schema';
import { Paciente } from '../pacientes/schemas/pacientes.schema';
import { UpdateConsultaDto } from './dto/update-consulta.dto';
import { CreateConsultaDto } from './dto/create-consulta.dto';


@Injectable()
export class ConsultaService {
  constructor(
  @InjectModel(Consulta.name)
  private readonly consultaModel: Model<Consulta>,

  @InjectModel(Paciente.name)
  private readonly pacienteModel: Model<Paciente>,
) {}
  create(createConsultaDto: CreateConsultaDto) {
    return new this.consultaModel(createConsultaDto).save();
  }

  findAll(query: {
    status?: string;
    minValorCobrado?: string | number;
    maxValorCobrado?: string | number;
  }) {
    const { status, minValorCobrado, maxValorCobrado } = query;
    const filter: any = {};

    if (status) filter.status = status;
    if (minValorCobrado !== undefined && minValorCobrado !== '') {
      filter.valorCobrado = { ...filter.valorCobrado, $gte: Number(minValorCobrado) };
    }
    if (maxValorCobrado !== undefined && maxValorCobrado !== '') {
      filter.valorCobrado = { ...filter.valorCobrado, $lte: Number(maxValorCobrado) };
    }

    return this.consultaModel.find(filter).exec();
  }

  async update(id: string, updateConsultaDto: UpdateConsultaDto) {
  const { valorCobrado, observacoesMedicas } = updateConsultaDto;

  const dadosAtualizados: Record<string, any> = {};

  if (valorCobrado !== undefined) {
    dadosAtualizados.valorCobrado = valorCobrado;
  }

  if (observacoesMedicas !== undefined) {
    dadosAtualizados.observacoesMedicas = observacoesMedicas;
  }

  const consulta = await this.consultaModel
    .findByIdAndUpdate(
      id,
      { $set: dadosAtualizados },
      { new: true, runValidators: true },
    )
    .exec();

  if (!consulta) {
    throw new NotFoundException(`Consulta com ID ${id} não encontrada.`);
  }

  return consulta;
}

async finalizar(
  id: string,
  observacoesMedicas?: string,
) {
  const dadosAtualizados: Record<string, any> = {
    status: 'Realizada',
  };

  if (observacoesMedicas !== undefined) {
    dadosAtualizados.observacoesMedicas = observacoesMedicas;
  }

  const consultaAtualizada = await this.consultaModel
    .findOneAndUpdate(
      { _id: id, status: 'Agendada' },
      { $set: dadosAtualizados },
      { new: true, runValidators: true },
    )
    .exec();

  if (!consultaAtualizada) {
    const consulta = await this.consultaModel.findById(id).exec();

    if (!consulta) {
      throw new NotFoundException(
        `Consulta com ID ${id} não encontrada.`,
      );
    }

    throw new BadRequestException(
      'Apenas consultas agendadas podem ser finalizadas',
    );
  }

  await this.pacienteModel.findByIdAndUpdate(
    consultaAtualizada.pacienteId,
    { $inc: { totalConsultasRealizadas: 1 } },
  ).exec();

  return consultaAtualizada;
}
async cancelar(id: string) {
  const consulta = await this.consultaModel.findById(id).exec();

  if (!consulta) {
    throw new NotFoundException(`Consulta com ID ${id} não encontrada.`);
  }

  if (consulta.status === 'Realizada') {
    throw new BadRequestException(
      'Não é possível cancelar um atendimento já finalizado',
    );
  }

  return this.consultaModel.findByIdAndUpdate(
    id,
    {
      $set: {
        status: 'Cancelada',
        deletedAt: new Date(),
      },
    },
    { new: true, runValidators: true },
  ).exec();
}

async remove(id: string) {
  const consulta = await this.consultaModel.findById(id).exec();

  if (!consulta) {
    throw new NotFoundException(`Consulta com ID ${id} não encontrada.`);
  }

  if (consulta.status !== 'Cancelada') {
    throw new BadRequestException(
      'A consulta precisa estar cancelada para ser excluída.',
    );
  }

  await this.consultaModel.findByIdAndDelete(id).exec();
}

}