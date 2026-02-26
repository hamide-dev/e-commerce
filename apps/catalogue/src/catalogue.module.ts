import { Module } from '@nestjs/common';
import { CatalogueController } from './catalogue.controller';
import { CatalogueService } from './catalogue.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products.entity';

@Module({
  imports: [TypeOrmModule.forRootAsync({
    inject:[ConfigModule],
    useFactory:(config)=> ({
      type: config.get('DB_TYPE'),
      host: config.get('DB_HOST'),
      port: config.get('DB_PORT'),
      username: config.get('DB_USER'),
      password: config.get('DB_PASS'),
      database: config.get('AUTH_DB_NAME'), 
      entities: [Product],
      synchronize: config.get('DB_SYNCHRONIZE'),
    })
  })],
  controllers: [CatalogueController],
  providers: [CatalogueService],
})
export class CatalogueModule {}
