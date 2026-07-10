import { BuildingsService } from './buildings.service';
import { CreateBuildingDto } from './dto/create-building.dto';
import { UpdateBuildingDto } from './dto/update-building.dto';
import { BuildingQueryDto } from './dto/building-query.dto';
import { UploadsService } from '../uploads/uploads.service';
import { File as MulterFile } from 'multer';
export declare class BuildingsController {
    private readonly buildingsService;
    private readonly uploadsService;
    constructor(buildingsService: BuildingsService, uploadsService: UploadsService);
    findAll(query: BuildingQueryDto): Promise<{
        items: import("./entities/building.entity").BuildingEntity[];
        meta: {
            page: number;
            limit: number;
            totalItems: number;
            totalPages: number;
        };
    }>;
    search(query: BuildingQueryDto): Promise<{
        items: import("./entities/building.entity").BuildingEntity[];
        meta: {
            page: number;
            limit: number;
            totalItems: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<import("./entities/building.entity").BuildingEntity>;
    create(createBuildingDto: CreateBuildingDto, file?: MulterFile): Promise<import("./entities/building.entity").BuildingEntity>;
    update(id: string, updateBuildingDto: UpdateBuildingDto, file?: MulterFile): Promise<import("./entities/building.entity").BuildingEntity>;
    remove(id: string): Promise<null>;
}
