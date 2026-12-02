import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { PinoLogger } from 'pino-http'; // observacao: logging estruturado

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validacao estrita na borda: nada entra sem schema validado.
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidUnknownValues: true }),
  );

  // CORS: liberar apenas origens conhecidas em producao (front PWA + painel).
  app.enableCors({ origin: process.env.ALLOWED_ORIGINS?.split(',') ?? [] });

  // Correlacao: cada request recebe um request-id propagado aos logs e eventos.
  app.use((req as any, _res, next) => {
    req.requestId = req.headers['x-request-id'] ?? crypto.randomUUID();
    next();
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

// Nota arquitetonica (referencia): iniciacao enxuta seguindo os 12 fatores
// (port binding via env, config externa, logs como stream). Ver ADR-005.
