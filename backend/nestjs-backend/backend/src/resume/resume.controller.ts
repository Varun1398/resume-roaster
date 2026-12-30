import { Controller, FileTypeValidator, MaxFileSizeValidator, ParseFilePipe, Post, Request, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { ResumeService } from './resume.service.js';
import { JwtAuthGuard } from '../authorization/guards/jwt-auth.guard.js';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('resume')
export class ResumeController {
    constructor(private readonly resumeService: ResumeService) { }

    @UseGuards(JwtAuthGuard)
    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    uploadResume(@UploadedFile(new ParseFilePipe({
        validators: [
            new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }),
            new FileTypeValidator({ fileType: 'application/pdf' })
        ]
    })) file: Express.Multer.File, @Request() req: any) {
        return this.resumeService.uploadResume(file, req.user)
    }
}

