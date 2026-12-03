import { Test, TestingModule } from '@nestjs/testing';
import { ConsultaController } from './consulta.controller';
import { ConsultaService } from './consulta.service';

describe('ConsultaController', () => {
  let controller: ConsultaController;
  const consultaService = {
    create: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ConsultaController],
      providers: [
        { provide: ConsultaService, useValue: consultaService },
      ],
    }).compile();

    controller = module.get<ConsultaController>(ConsultaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('create delegates to ConsultaService', async () => {
    const dto = {
      codigoAtendimento: 'ATD-001',
      pacienteId: '507f1f77bcf86cd799439011',
      medicoId: '507f191e810c19729de860ea',
      valorCobrado: 100,
    };
    const consulta = { _id: '507f1f77bcf86cd799439012', ...dto };
    consultaService.create.mockResolvedValue(consulta);

    await expect(controller.create(dto)).resolves.toEqual(consulta);
    expect(consultaService.create).toHaveBeenCalledWith(dto);
  });
});
