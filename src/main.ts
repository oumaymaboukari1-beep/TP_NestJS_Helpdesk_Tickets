import { NestFactory } from '@nestjs/core'; 
import { AppModule } from './app.module'; 
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'; 
  
async function bootstrap() { 
  const app = await NestFactory.create(AppModule); 
  
  const config = new DocumentBuilder() 
    .setTitle('Helpdesk API') 
    .setDescription('API REST pour la gestion des tickets de support') 
    .setVersion('1.0') 
    .addTag('tickets') 
    .build(); 
  
  const document = SwaggerModule.createDocument(app, config); 
  SwaggerModule.setup('api-docs', app, document); 
  
  await app.listen(3000); 
} 
bootstrap();