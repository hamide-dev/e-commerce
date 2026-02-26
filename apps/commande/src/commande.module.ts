import { Module } from '@nestjs/common';
import { CommandeController } from './commande.controller';
import { CommandeService } from './commande.service';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './order.entity';
import { OrderItem } from './orderItem.entity';

@Module({
  imports: [TypeOrmModule.forRootAsync({
    inject:[ConfigService],
    useFactory:(config)=>({
      type: config.get('DB_TYPE'),
      host: config.get('DB_HOST'),
      port: config.get('DB_PORT'),
      username: config.get('DB_USER'),
      password: config.get('DB_PASS'),
      database: config.get('ORDER_DB_NAME'), 
      entities: [Order ,OrderItem],
      synchronize: config.get('DB_SYNCHRONIZE'),
    })
  })],
  controllers: [CommandeController],
  providers: [CommandeService],
})
export class CommandeModule {}
