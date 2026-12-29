import { Body, Controller, Cookies, Get, HttpStatus, Post, Request, Res, UseGuards, ValidationPipe } from '@nestjs/common';
import { SignupDto } from './dto/signup.dto.js';
import { AuthorizationService } from './authorization.service.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import type { Response } from 'express';

@Controller('authorization')
export class AuthorizationController {
    constructor(private readonly authService: AuthorizationService) { }

    private setRefreshCookie(response: Response, rawToken: string, expiresAt: Date) {
        response.cookie("refresh_token", rawToken, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            expires: expiresAt
        })
    }
    private clearCookie(response: Response) {
        response.clearCookie("refresh_token", {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            path: '/'
        })
    }

    @UseGuards(JwtAuthGuard)
    @Get('/me')
    verifyLogin(@Request() req: any) {
        return req.user
    }

    @Post('/login')
    async userLogin(@Res({ passthrough: true }) response: Response, @Body(ValidationPipe) loginDto: LoginDto) {
        const result = await this.authService.userLogin(loginDto)
        this.setRefreshCookie(response, result.rawToken, result.expiresAt)
        return {
            userData: result.userData,
            accessToken: result.accessToken
        }
    }


    @Post('/signup')
    register(@Body(ValidationPipe) signupDto: SignupDto) {
        return this.authService.register(signupDto)
    }

    @Post('/refresh')
    async refresh(@Cookies('refresh_token') cookie: string, @Res({ passthrough: true }) response: Response) {
        const refreshedResult = await this.authService.refresh(cookie)
        this.setRefreshCookie(response, refreshedResult.rawToken, refreshedResult.expiresAt)
        return {
            userData: refreshedResult.userData,
            accessToken: refreshedResult.accessToken
        }
    }

    @Post('/logout')
    async logout(@Cookies('refresh_token') cookie: string, @Res({ passthrough: true }) response: Response) {
        this.clearCookie(response)
        return this.authService.logout(cookie)
    }

}
