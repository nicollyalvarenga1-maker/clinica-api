import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { createObserveModule } from '@nestjs/observe';
import { Connection } from 'mongoose';

import { AppController } from './app.controller';
import { AppService } from './app.service';

// Importação dos Módulos das Entidades
import { ConsultaModule } from './consulta/consulta.module';
import { MedicosModule } from './medicos/medicos.module';
import { PacientesModule } from './pacientes/pacientes.module';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('DATABASE_URL'),
        onConnectionCreate: (connection: Connection) => {
          connection.on('connected', () => {
            console.log('Banco de dados conectado com sucesso!');
          });
        },
      }),
    }),
    PacientesModule,
    MedicosModule,
    ConsultaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  
}