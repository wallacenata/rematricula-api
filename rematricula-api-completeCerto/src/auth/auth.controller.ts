import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ApiTags, ApiBody, ApiResponse } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @ApiBody({ type: LoginDto })
  @ApiResponse({ status: 201, description: 'Retorna accessToken (JWT)' })
  async login(@Body() body: LoginDto) {
    const aluno = await this.authService.validateAluno(body.email, body.senha);
    if (!aluno) throw new UnauthorizedException('Credenciais inválidas');
    return this.authService.login(aluno);
  }
}
