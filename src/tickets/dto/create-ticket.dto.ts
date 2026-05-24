import { ApiProperty } from '@nestjs/swagger'; 
import { TicketPriority } from '../entities/ticket.entity';
export class CreateTicketDto { 
  @ApiProperty({ example: 'Problème de connexion' }) 
  title!: string; 
  
  @ApiProperty({ 
    example: 'Je ne peux pas me connecter à mon compte depuis ce matin.', 
  }) 
  description!: string; 
  
  @ApiProperty({ example: 'Ahmed Ben Ali' }) 
  requesterName!: string; 
  
  @ApiProperty({ enum: TicketPriority, example: TicketPriority.HIGH }) 
  priority!: TicketPriority; 
} 