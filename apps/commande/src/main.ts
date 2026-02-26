import { NestFactory } from '@nestjs/core';
import { CommandeModule } from './commande.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(CommandeModule);
   app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.port ?? 3003);
}
bootstrap();
