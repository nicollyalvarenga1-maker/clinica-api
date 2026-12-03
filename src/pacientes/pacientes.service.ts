import { Injectable, ConflictException, BadRequestException, NotFoundException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Paciente } from './schemas/pacientes.schema';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { FilterPacienteDto } from './dto/filter-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';
import { Consulta } from '../consulta/schemas/consulta.schema';

@Injectable()
export class PacientesService {
  private readonly logger = new Logger(PacientesService.name);

  constructor(
  @InjectModel(Paciente.name)
  private pacienteModel: Model<Paciente>,

  @InjectModel(Consulta.name)
  private consultaModel: Model<Consulta>,
) {}
  async create(createPacienteDto: CreatePacienteDto): Promise<Paciente> {
    try {
      const novoPaciente = new this.pacienteModel(createPacienteDto);
      return await novoPaciente.save();
    } catch (error: unknown) {
      if (!(error instanceof globalThis.Error)) {
        throw error;
      }

      this.logger.error(`Erro ao cadastrar paciente: ${error.message}`, error.stack);
      // Intercepta duplicação de chave única (CPF) -> HTTP 409 [3]
      if ('code' in error && error.code === 11000) {
        throw new ConflictException('CPF já cadastrado.');
      }
      // Intercepta erros de validação (enum, min) -> HTTP 400 [3]
      if (error.name === 'ValidationError') {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
  }

  async findAll(query: FilterPacienteDto) {
    const {
      convenio,
      nome,
      page = 1,
      limit = 10,
      sortBy = query.sort ?? 'nome',
      order = 'asc',
    } = query;
    const filter: any = { ativo: true };

    if (convenio) {
      filter.convenio = convenio;
    }
    if (nome) {
      // Busca parcial case-insensitive [3]
      filter.nome = { $regex: nome, $options: 'i' };
    }

    const skip = (page - 1) * limit;

    return this.pacienteModel
      .find(filter)
      .select('-__v') // Oculta o campo __v [3]
      .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
      .skip(skip)
      .limit(limit)
      .exec();
  }

  async findOne(id: string): Promise<Paciente> {
    const paciente = await this.pacienteModel.findById(id).select('-__v').exec();
    if (!paciente) {
      throw new NotFoundException(`Paciente com ID ${id} não encontrado.`); // HTTP 404 [3]
    }
    return paciente;
  }


async update(
  id: string,
  updatePacienteDto: UpdatePacienteDto,
): Promise<Paciente> {
  try {
    const pacienteAtualizado = await this.pacienteModel
      .findByIdAndUpdate(
        id,
        { $set: updatePacienteDto },
        {
          new: true,
          runValidators: true,
        },
      )
      .exec();

    if (!pacienteAtualizado) {
      throw new NotFoundException(
        `Paciente com ID ${id} não encontrado.`,
      );
    }

    return pacienteAtualizado;
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      throw new BadRequestException(error.message);
    }

    throw error;
  }
}

async remove(id: string): Promise<void> {
  // 1. Verifica se o paciente existe
  const paciente = await this.pacienteModel.findById(id).exec();

  if (!paciente) {
    throw new NotFoundException(
      `Paciente com ID ${id} não encontrado.`,
    );
  }

  // 2. Verifica se existem consultas agendadas
  const consultaAgendada = await this.consultaModel.findOne({
    pacienteId: paciente._id,
    status: 'Agendada',
  }).exec();

  if (consultaAgendada) {
    throw new BadRequestException(
      'Não é possível desativar paciente com consultas agendadas.',
    );
  }

  // 3. Realiza a exclusão lógica
  await this.pacienteModel.findByIdAndUpdate(
    id,
    { $set: { ativo: false } },
    { new: true },
  ).exec();
}

async reactivate(id: string): Promise<Paciente> {
  const pacienteReativado = await this.pacienteModel
    .findByIdAndUpdate(
      id,
      { $set: { ativo: true } },
      {
        new: true,
        runValidators: true,
      },
    )
    .exec();

  if (!pacienteReativado) {
    throw new NotFoundException(
      `Paciente com ID ${id} não encontrado.`,
    );
  }

  return pacienteReativado;
}

}