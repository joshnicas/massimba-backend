"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const path_1 = require("path");
const fs_1 = require("fs");
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const app_module_1 = require("./app.module");
const global_exception_filter_1 = require("./common/filters/global-exception.filter");
const response_interceptor_1 = require("./common/interceptors/response.interceptor");
function flattenValidationErrors(errors, parentPath = '') {
    return errors.flatMap((error) => {
        const path = parentPath ? `${parentPath}.${error.property}` : error.property;
        const messages = error.constraints ? Object.values(error.constraints).map((message) => `${path}: ${message}`) : [];
        const nested = error.children?.length ? flattenValidationErrors(error.children, path) : [];
        return [...messages, ...nested];
    });
}
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        bufferLogs: true,
    });
    (0, fs_1.mkdirSync)((0, path_1.join)(process.cwd(), 'uploads'), { recursive: true });
    app.useLogger(['error', 'warn', 'log', 'debug', 'verbose']);
    app.use((0, helmet_1.default)());
    app.use((0, compression_1.default)());
    app.enableCors({
        origin: process.env.CORS_ORIGIN?.split(',').map((origin) => origin.trim()).filter(Boolean) ?? true,
        credentials: true,
    });
    app.useStaticAssets((0, path_1.join)(process.cwd(), 'uploads'), { prefix: '/uploads' });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
        exceptionFactory: (errors) => new common_1.BadRequestException(flattenValidationErrors(errors)),
    }));
    app.useGlobalFilters(new global_exception_filter_1.GlobalExceptionFilter());
    app.useGlobalInterceptors(new response_interceptor_1.ResponseInterceptor());
    const logger = new common_1.Logger('Bootstrap');
    logger.log(`Environment: ${process.env.NODE_ENV ?? 'development'}`);
    logger.log(`Listening on port ${process.env.PORT ?? 3000}`);
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
//# sourceMappingURL=main.js.map