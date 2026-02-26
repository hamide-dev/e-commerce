import { NestFactory } from '@nestjs/core';
import { PayementModule } from './payement.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(PayementModule);
   app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.port ?? 3004);
}
bootstrap();
