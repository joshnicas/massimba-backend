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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BuildingsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const building_entity_1 = require("./entities/building.entity");
let BuildingsService = class BuildingsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createBuildingDto) {
        const { categoryId, floor, ...rest } = createBuildingDto;
        const building = await this.prisma.building.create({
            data: {
                ...rest,
                floor: 0,
                category: {
                    connectOrCreate: {
                        where: { name: 'General' },
                        create: { name: 'General', icon: 'building' },
                    },
                },
            },
            include: {
                category: true,
            },
        });
        return this.toEntity(building);
    }
    async findAll(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 10;
        const where = this.createWhere(query);
        const [totalItems, buildings] = await this.prisma.$transaction([
            this.prisma.building.count({ where }),
            this.prisma.building.findMany({
                where,
                include: { category: true },
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: 'desc' },
            }),
        ]);
        return {
            items: buildings.map((building) => this.toEntity(building)),
            meta: {
                page,
                limit,
                totalItems,
                totalPages: Math.max(1, Math.ceil(totalItems / limit)),
            },
        };
    }
    async search(query) {
        return this.findAll(query);
    }
    async findOne(id) {
        const building = await this.prisma.building.findUnique({
            where: { id },
            include: { category: true },
        });
        if (!building) {
            throw new common_1.NotFoundException('Building not found');
        }
        return this.toEntity(building);
    }
    async update(id, updateBuildingDto) {
        await this.findOne(id);
        const { categoryId, floor, ...rest } = updateBuildingDto;
        const building = await this.prisma.building.update({
            where: { id },
            data: {
                ...rest,
                floor: 0,
            },
            include: { category: true },
        });
        return this.toEntity(building);
    }
    async remove(id) {
        await this.findOne(id);
        await this.prisma.building.delete({ where: { id } });
        return null;
    }
    createWhere(query) {
        return {
            ...(query.q
                ? {
                    OR: [
                        { name: { contains: query.q, mode: 'insensitive' } },
                        { description: { contains: query.q, mode: 'insensitive' } },
                    ],
                }
                : {}),
        };
    }
    toEntity(building) {
        return new building_entity_1.BuildingEntity({
            ...building,
            category: building.category ? { ...building.category } : undefined,
        });
    }
};
exports.BuildingsService = BuildingsService;
exports.BuildingsService = BuildingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BuildingsService);
//# sourceMappingURL=buildings.service.js.map