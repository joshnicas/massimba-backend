import { PrismaService } from '../prisma/prisma.service';
import { CreateBuildingDto } from './dto/create-building.dto';
import { UpdateBuildingDto } from './dto/update-building.dto';
import { BuildingEntity } from './entities/building.entity';
import { BuildingQueryDto } from './dto/building-query.dto';
export declare class BuildingsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createBuildingDto: CreateBuildingDto): Promise<BuildingEntity>;
    findAll(query: BuildingQueryDto): Promise<{
        items: BuildingEntity[];
        meta: {
            page: number;
            limit: number;
            totalItems: number;
            totalPages: number;
        };
    }>;
    search(query: BuildingQueryDto): Promise<{
        items: BuildingEntity[];
        meta: {
            page: number;
            limit: number;
            totalItems: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<BuildingEntity>;
    update(id: string, updateBuildingDto: UpdateBuildingDto): Promise<BuildingEntity>;
    remove(id: string): Promise<null>;
    private createWhere;
    private toEntity;
}
