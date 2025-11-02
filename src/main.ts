import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MyLoggerService } from './my-logger/my-logger.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true, // ensure early logs are captured
  });

  const logger = app.get(MyLoggerService);
  app.useLogger(logger);

  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT ?? 3000);

  logger.log(`🚀 Server running on http://localhost:${process.env.PORT ?? 3000}`, 'Bootstrap');
}

bootstrap().catch((err) => {
  console.error('❌ Error during bootstrap:', err);
});
