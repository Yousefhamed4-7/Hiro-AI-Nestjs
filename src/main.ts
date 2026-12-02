import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerDocumentOptions, SwaggerModule } from '@nestjs/swagger';
import {
  SWAGGER_CDN_OPTIONS,
  swaggerConfig,
} from './common/config/swagger.config';
import { TranslateResponseInterceptor } from './common/interceptors/translate-response.interceptor';
import { TranslateExceptionFilter } from './common/filters/translate-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());

  const reflector = app.get(Reflector);
  app.useGlobalInterceptors(new TranslateResponseInterceptor(reflector));
  app.useGlobalFilters(new TranslateExceptionFilter());

  app.enableCors({
    origin: [
      ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL] : []),
      'http://localhost:5173',
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Swagger Config
  const config = swaggerConfig.build();
  const options: SwaggerDocumentOptions = {
    operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
  };

  const documentFactory = () =>
    SwaggerModule.createDocument(app, config, options);

  SwaggerModule.setup('api', app, documentFactory, SWAGGER_CDN_OPTIONS);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
