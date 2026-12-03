import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { Consulta } from '../consulta/schemas/consulta.schema';
import { MedicosService } from './medicos.service';
import { Medico } from './schemas/medicos.schema';


describe('MedicosService', () => {
  let service: MedicosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MedicosService,
        { provide: getModelToken(Medico.name), useValue: {} },
        { provide: getModelToken(Consulta.name), useValue: {} },
      ],
    }).compile();

    service = module.get<MedicosService>(MedicosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
