import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { PacientesService } from './pacientes.service';
import { Paciente } from './schemas/pacientes.schema';

describe('PacientesService', () => {
  let service: PacientesService;
  const query = {
    select: jest.fn().mockReturnThis(),
    sort: jest.fn().mockReturnThis(),
    skip: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    exec: jest.fn().mockResolvedValue([]),
  };
  const pacienteModel = {
    find: jest.fn().mockReturnValue(query),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PacientesService,
        { provide: getModelToken(Paciente.name), useValue: pacienteModel },
      ],
    }).compile();

    service = module.get<PacientesService>(PacientesService);
  });

  it('filters by convenio and applies the requested sort order', async () => {
    await service.findAll({
      convenio: 'Unimed',
      sortBy: 'nome',
      order: 'desc',
    });

    expect(pacienteModel.find).toHaveBeenCalledWith({
      ativo: true,
      convenio: 'Unimed',
    });
    expect(query.sort).toHaveBeenCalledWith({ nome: -1 });
  });
});
