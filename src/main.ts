import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //unn property ko remove kr dega jo dto mai define nhi
      forbidNonWhitelisted: true, // if any known field got , then throw error
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
