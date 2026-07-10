"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt_1 = __importDefault(require("bcrypt"));
const prisma_service_1 = require("../prisma/prisma.service");
const admin_entity_1 = require("./entities/admin.entity");
let AdminService = class AdminService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        const admin = await this.prisma.admin.create({
            data: {
                username: data.username,
                email: data.email,
                password: await bcrypt_1.default.hash(data.password, 12),
            },
        });
        return this.toEntity(admin);
    }
    async findById(id) {
        const admin = await this.prisma.admin.findUnique({ where: { id } });
        if (!admin) {
            throw new common_1.NotFoundException('Admin not found');
        }
        return this.toEntity(admin);
    }
    async findByCredentials(identifier, password) {
        const admin = await this.prisma.admin.findFirst({
            where: {
                OR: [{ username: identifier }, { email: identifier }],
            },
        });
        if (!admin) {
            return null;
        }
        const passwordMatches = await bcrypt_1.default.compare(password, admin.password);
        return passwordMatches ? this.toEntity(admin) : null;
    }
    toEntity(admin) {
        return new admin_entity_1.AdminEntity({
            id: admin.id,
            username: admin.username,
            email: admin.email,
        });
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AdminService);
//# sourceMappingURL=admin.service.js.map