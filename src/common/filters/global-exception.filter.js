"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var GlobalExceptionFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
let GlobalExceptionFilter = GlobalExceptionFilter_1 = class GlobalExceptionFilter {
    logger = new common_1.Logger(GlobalExceptionFilter_1.name);
    catch(exception, host) {
        const context = host.switchToHttp();
        const response = context.getResponse();
        const request = context.getRequest();
        const prismaError = exception;
        if (prismaError?.code) {
            const mapped = this.mapPrismaError(prismaError.code, prismaError.meta?.target);
            response.status(mapped.statusCode).json({
                success: false,
                ...mapped,
                path: request.url,
                timestamp: new Date().toISOString(),
            });
            return;
        }
        if (exception instanceof common_1.HttpException) {
            const statusCode = exception.getStatus();
            const body = exception.getResponse();
            const message = typeof body === 'object' && body !== null && 'message' in body ? body.message : exception.message;
            response.status(statusCode).json({
                success: false,
                statusCode,
                message,
                error: exception.name,
                path: request.url,
                timestamp: new Date().toISOString(),
                details: body,
            });
            return;
        }
        this.logger.error(exception);
        response.status(common_1.HttpStatus.INTERNAL_SERVER_ERROR).json({
            success: false,
            statusCode: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Internal server error',
            error: 'InternalServerError',
            path: request.url,
            timestamp: new Date().toISOString(),
        });
    }
    mapPrismaError(code, target) {
        switch (code) {
            case 'P2002':
                return {
                    statusCode: common_1.HttpStatus.CONFLICT,
                    message: `${target?.join(', ') ?? 'Unique field'} already exists`,
                    error: 'Conflict',
                };
            case 'P2025':
                return {
                    statusCode: common_1.HttpStatus.NOT_FOUND,
                    message: 'Record not found',
                    error: 'Not Found',
                };
            case 'P2003':
                return {
                    statusCode: common_1.HttpStatus.BAD_REQUEST,
                    message: 'Related record does not exist or is still in use',
                    error: 'Bad Request',
                };
            default:
                return {
                    statusCode: common_1.HttpStatus.BAD_REQUEST,
                    message: 'Database error',
                    error: 'Bad Request',
                };
        }
    }
};
exports.GlobalExceptionFilter = GlobalExceptionFilter;
exports.GlobalExceptionFilter = GlobalExceptionFilter = GlobalExceptionFilter_1 = __decorate([
    (0, common_1.Catch)()
], GlobalExceptionFilter);
//# sourceMappingURL=global-exception.filter.js.map