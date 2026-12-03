import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Res,
  HttpStatus,
  Patch,
  Delete,
HttpCode
} from '@nestjs/common';

import type { Response } from 'express';
import { PacientesService } from './pacientes.service';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';
import { FilterPacienteDto } from './dto/filter-paciente.dto';
@Controller('pacientes')
export class PacientesController {
  constructor(private readonly pacientesService: PacientesService) {}

  @Post()
  async create(@Body() createPacienteDto: CreatePacienteDto, @Res() res: Response) {
    const paciente = await this.pacientesService.create(createPacienteDto);
    res.setHeader('Location', `/pacientes/${paciente._id}`); // Retorna o cabeçalho Location [3]
    return res.status(HttpStatus.CREATED).json(paciente);
  }

  @Get()
  async findAll(@Query() query: FilterPacienteDto) {
    return this.pacientesService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.pacientesService.findOne(id);
  }


@Patch(':id')
async update(
  @Param('id') id: string,
  @Body() updatePacienteDto: UpdatePacienteDto,
) {
  return this.pacientesService.update(id, updatePacienteDto);
}

@Delete(':id')
@HttpCode(HttpStatus.NO_CONTENT)
async remove(@Param('id') id: string) {
  return this.pacientesService.remove(id);
}

@Patch(':id/reativar')
async reactivate(@Param('id') id: string) {
  return this.pacientesService.reactivate(id);
}

}