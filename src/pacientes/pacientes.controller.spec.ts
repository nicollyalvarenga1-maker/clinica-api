import { Test, TestingModule } from '@nestjs/testing';
import { PacientesController } from './pacientes.controller';
import { PacientesService } from './pacientes.service';

describe('PacientesController', () => {
  let controller: PacientesController;
  const pacientesService = {
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PacientesController],
      providers: [
        { provide: PacientesService, useValue: pacientesService },
      ],
    }).compile();

    controller = module.get<PacientesController>(PacientesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll delegates to PacientesService', async () => {
    const query = { convenio: 'Unimed' };
    const pacientes = [{ nome: 'Ana' }];
    pacientesService.findAll.mockResolvedValue(pacientes);

    await expect(controller.findAll(query)).resolves.toEqual(pacientes);
    expect(pacientesService.findAll).toHaveBeenCalledWith(query);
  });
});
