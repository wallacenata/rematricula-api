import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getRoot(): string {
    return '🚀 API de Rematrícula está funcionando! Acesse /api para ver a documentação.';
  }
}
