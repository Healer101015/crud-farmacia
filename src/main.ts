import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Ativa as validações globais
  app.useGlobalPipes(new ValidationPipe());

  // Habilita o CORS (boa prática)
  app.enableCors();

  await app.listen(3000);
}
bootstrap();