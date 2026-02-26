import { Module } from '@nestjs/common';
import { PayementController } from './payement.controller';
import { PayementService } from './payement.service';
import { ConfigService} from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './payement.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject:[ConfigService],
      useFactory:(config)=>({
              type: config.get('DB_TYPE'),
              host: config.get('DB_HOST'),
              port: config.get('DB_PORT'),
              username: config.get('DB_USER'),
              password: config.get('DB_PASS'),
              database: config.get('PAYMENT_DB_NAME'), 
              entities: [Payment],
              synchronize: config.get('DB_SYNCHRONIZE'),
      })
    })
  ],
  controllers: [PayementController],
  providers: [PayementService],
})
export class PayementModule {}
