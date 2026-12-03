import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Patch,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import { ConsultaService } from './consulta.service';
import { UpdateConsultaDto } from './dto/update-consulta.dto';
import { CreateConsultaDto } from './dto/create-consulta.dto';


@Controller('consultas')
export class ConsultaController {
  constructor(private readonly consultaService: ConsultaService) {}

@Post()
create(@Body() createConsultaDto: CreateConsultaDto) {
  return this.consultaService.create(createConsultaDto);
}

  @Get()
  findAll(@Query() query: {
    status?: string;
    minValorCobrado?: string;
    maxValorCobrado?: string;
  }) {
    return this.consultaService.findAll(query);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateConsultaDto: UpdateConsultaDto,
  ) {
    return this.consultaService.update(id, updateConsultaDto);
  }

  @Patch(':id/finalizar')
  finalizar(
    @Param('id') id: string,
    @Body('observacoesMedicas') observacoesMedicas?: string,
  ) {
    return this.consultaService.finalizar(id, observacoesMedicas);
  }

  @Patch(':id/cancelar')
  cancelar(@Param('id') id: string) {
    return this.consultaService.cancelar(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.consultaService.remove(id);
  }
}
