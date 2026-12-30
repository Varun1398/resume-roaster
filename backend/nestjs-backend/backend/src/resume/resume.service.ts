import { HttpService } from '@nestjs/axios';
import { BadGatewayException, GatewayTimeoutException, HttpException, Injectable, InternalServerErrorException, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { isAxiosError } from 'axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ResumeService {
    constructor(private readonly httpService: HttpService, private readonly configService: ConfigService) { }

    async uploadResume(file: Express.Multer.File, user: any) {

        try {
            const formData = new FormData()
            const { originalname, buffer, mimetype } = file
            const fileBlob = new Blob([new Uint8Array(buffer)], { type: mimetype })
            formData.append('file', fileBlob, originalname)
            const getInternalKey = this.configService.getOrThrow<string>("INTERNAL_API_KEY")
            const response = await firstValueFrom(this.httpService.post('http://localhost:8000/resume/upload', formData, {
                timeout: 120000, headers: {
                    "X-Internal-API-Key": getInternalKey
                }
            }))
            return response.data
        } catch (error) {
            if (isAxiosError(error)) {
                const errorCode = error.code;

                // Handle timeout
                if (errorCode === 'ECONNABORTED' || errorCode === 'ETIMEDOUT') {
                    throw new GatewayTimeoutException(
                        'Resume processing timed out. Please try again.'
                    );
                }

                // Handle server unavailability
                if (errorCode === 'ECONNREFUSED') {
                    throw new ServiceUnavailableException(
                        'Resume analysis service is temporarily unavailable. Please try again later.'
                    );
                }

                // Handle HTTP errors returned by Python
                if (error.response) {
                    const status = error.response.status;
                    const message = error.response.data?.detail;

                    if (status === 400) {
                        throw new HttpException(
                            typeof message === 'string' ? message : 'Invalid resume',
                            status
                        );
                    }
                    if (status === 500) {
                        throw new BadGatewayException('Resume processing failed, Please try again later.')
                    }
                }
            }

            // throw new InternalServerErrorException('Resume processing failed, Please try again later.');
        }
    }
}