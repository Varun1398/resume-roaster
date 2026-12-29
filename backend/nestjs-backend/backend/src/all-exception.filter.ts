import { ArgumentsHost, Catch, HttpException, HttpStatus } from "@nestjs/common"
import { BaseExceptionFilter } from "@nestjs/core"
import { LoggerService } from "./logger/logger.service.js"
import { PrismaClientValidationError } from "@prisma/client/runtime/client"

type ResponseObj = {
    statusCode: number,
    timeStamp: string,
    path: string,
    response: string | object
}

// TODO: Uncomment when implementing custom logs

// @Catch()
// export class AllExceptionsFilter extends BaseExceptionFilter {
//     private readonly logger = new LoggerService(AllExceptionsFilter.name)

//     catch(exception: any, host: ArgumentsHost): void {
//         const ctx = host.switchToHttp()
//         const response = ctx.getResponse();
//         const request = ctx.getRequest<Request>();

//         const responseObj: ResponseObj = {
//             statusCode: 500,
//             timeStamp: new Date().toISOString(),
//             path: request.url,
//             response: ''
//         }

//         if (exception instanceof HttpException) {
//             responseObj.statusCode = exception.getStatus()
//             responseObj.response = exception.getResponse()
//         } else if (exception instanceof PrismaClientValidationError) {
//             responseObj.statusCode = 422
//             responseObj.response = exception.message.replaceAll(/\n/g, '')
//         } else {
//             responseObj.statusCode = HttpStatus.INTERNAL_SERVER_ERROR
//             responseObj.response = 'Internal Server Error'
//         }
//         response.status(responseObj.statusCode).json(responseObj)
//         this.logger.error(responseObj.response, AllExceptionsFilter.name)
//         super.catch(exception, host)
//     }
// }