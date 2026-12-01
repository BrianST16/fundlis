import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { LimitadorPeticiones, cabecerasSeguridad, reglasPorDefecto } from './common/seguridad-http';

async function bootstrap() {
  const log = new Logger('Bootstrap');
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const config = app.get(ConfigService);

  app.useBodyParser('json', { limit: '5mb' });

  // D-65: detras de un proxy (hosting), la IP real llega en X-Forwarded-For.
  const proxy = config.get<string>('TRUST_PROXY');
  if (proxy) app.set('trust proxy', /^\d+$/.test(proxy) ? Number(proxy) : proxy);
  // No anunciar el framework.
  app.disable('x-powered-by');
  // S1: cabeceras de seguridad. S2: limite de peticiones por IP ("off" lo desactiva).
  app.use(cabecerasSeguridad(config.get<string>('NODE_ENV') === 'production'));
  if (config.get<string>('LIMITE_PETICIONES') !== 'off') {
    const general = Number(config.get<string>('LIMITE_PETICIONES_MINUTO')) || 300;
    // Detras de Cloudflare (Render): IP_CLIENTE_CABECERA=cf-connecting-ip.
    app.use(new LimitadorPeticiones(reglasPorDefecto(general)).middleware(config.get<string>('IP_CLIENTE_CABECERA')));
  }

  app.setGlobalPrefix('api');

  // CORS restringido a los origenes declarados. Sin comodines.
  const origenes = (config.get<string>('CORS_ORIGINS') || 'http://localhost:4200')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  // El navegador envia el origen con esquema (https://...). Uno sin esquema
  // nunca coincide y el frontend veria "0 Unknown Error".
  for (const o of origenes.filter((x) => !/^https?:\/\//.test(x))) {
    log.warn(`CORS_ORIGINS: "${o}" no empieza por https:// o http://; el navegador nunca coincidirá con ese origen.`);
  }
  app.enableCors({
    origin: origenes,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: false,
    maxAge: 600,
  });

  // Toda entrada pasa por validacion y se descartan campos no declarados.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const puerto = Number(config.get<string>('PORT')) || 3000;
  await app.listen(puerto);
  log.log(`API escuchando en http://localhost:${puerto}/api`);
  log.log(`Salud: http://localhost:${puerto}/api/salud`);
  log.log(`CORS permitido para: ${origenes.join(', ')}`);
}

bootstrap();
