import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Consulta } from '../consulta/schemas/consulta.schema';
import { CreateMedicoDto } from './dto/create-medicos.dto';
import { Medico } from './schemas/medicos.schema';
import { UpdateMedicoDto } from './dto/update-medicos.dto';


@Injectable()
export class MedicosService {

  
  constructor(
    @InjectModel(Medico.name) private readonly medicoModel: Model<Medico>,
    @InjectModel(Consulta.name) private readonly consultaModel: Model<Consulta>,
  ) {}

  create(createMedicoDto: CreateMedicoDto) {
    return new this.medicoModel(createMedicoDto).save();
  }

  findAll(query: Record<string, string>) {
    const filter: Record<string, any> = {};

    if (query.especialidade) {
      filter.especialidade = query.especialidade;
    }
    if (query.minValor || query.maxValor) {
      filter.valorConsulta = {};
      if (query.minValor) filter.valorConsulta.$gte = Number(query.minValor);
      if (query.maxValor) filter.valorConsulta.$lte = Number(query.maxValor);
    }

    return this.medicoModel.find(filter).select('-__v').exec();
  }

  async findOne(id: string): Promise<Medico> {
    const medico = await this.medicoModel.findById(id).select('-__v').exec();
    if (!medico) {
      throw new NotFoundException(`Médico com ID ${id} não encontrado.`);
    }
    return medico;
  }

  async remove(id: string) {
    const medico = await this.medicoModel.findById(id).exec();
    if (!medico) {
      throw new NotFoundException(`Médico com ID ${id} não encontrado.`);
    }
    if (medico.protegido) {
      throw new BadRequestException('Médico protegido não pode ser excluído.');
    }

    const consulta = await this.consultaModel.exists({ medicoId: id });
    if (consulta) {
      throw new BadRequestException('Médico possui consultas vinculadas e não pode ser excluído.');
    }

    await this.medicoModel.findByIdAndDelete(id).exec();
    return { deleted: true };
  }
  private readonly logger = new Logger(MedicosService.name);

  async update(
  id: string,
  updateMedicoDto: UpdateMedicoDto,
): Promise<Medico> {
  // Verifica se o valor está abaixo de R$ 50,00
  if (
    updateMedicoDto.valorConsulta !== undefined &&
    updateMedicoDto.valorConsulta < 50
  ) {
    this.logger.warn(
      'Atenção: Valor de consulta abaixo do piso da clínica.',
    );
  }

  const medicoAtualizado = await this.medicoModel
    .findByIdAndUpdate(
      id,
      { $set: updateMedicoDto },
      {
        new: true,
        runValidators: true,
      },
    )
    .exec();

  if (!medicoAtualizado) {
    throw new NotFoundException(
      `Médico com ID ${id} não encontrado.`,
    );
  }

  return medicoAtualizado;
}
}