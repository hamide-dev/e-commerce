import { NestFactory } from '@nestjs/core';
import { CatalogueModule } from './catalogue.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(CatalogueModule);
   app.useGlobalPipes(new ValidationPipe   ());
  await app.listen(process.env.port ?? 3002);
}
bootstrap();
