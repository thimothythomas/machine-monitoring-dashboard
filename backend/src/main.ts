import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for frontend communication
  app.enableCors({
    origin: ['http://localhost:3000', 'http://localhost:3002', 'http://localhost:5173'], // Add your frontend URLs
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove properties not in DTOs
      forbidNonWhitelisted: true, // Throw error for unknown properties
      transform: true, // Transform payloads to DTO instances
    }),
  );

  // Global prefix for all routes
  app.setGlobalPrefix('api');

  const port = process.env.PORT || 3001;
  await app.listen(port);

  console.log(
    `🚀 Machine Monitoring Dashboard API is running on: http://localhost:${port}/api`,
  );
  console.log(`📖 Available endpoints:`);
  console.log(`   POST /api/auth/login - User login`);
  console.log(`   GET  /api/auth/profile - Get user profile (protected)`);
  console.log(`   GET  /api/machines - Get all machines (protected)`);
  console.log(`   GET  /api/machines/:id - Get specific machine (protected)`);
  console.log(
    `   POST /api/machines/:id/update - Update machine readings (protected)`,
  );
  console.log(`🔌 WebSocket server is also running on the same port`);
}

void bootstrap();
