import { NestFactory, HttpAdapterHost } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
// import { AllExceptionsFilter } from './all-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // TODO: Custom logger
  // const { httpAdapter } = app.get(HttpAdapterHost)
  // app.useGlobalFilters(new AllExceptionsFilter(httpAdapter))
  const globalPipesConfig = new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })
  app.enableCors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });
  app.setGlobalPrefix('api')
  app.useGlobalPipes(globalPipesConfig)
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
