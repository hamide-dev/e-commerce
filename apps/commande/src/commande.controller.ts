import { Controller, Get } from '@nestjs/common';
import { CommandeService } from './commande.service';

@Controller()
export class CommandeController {
  constructor(private readonly commandeService: CommandeService) {}

  @Get()
  getHello(): string {
    return this.commandeService.getHello();
  }
}
