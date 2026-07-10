import { CategoryEntity } from '../../categories/entities/category.entity';
export declare class BuildingEntity {
    id: string;
    name: string;
    description?: string | null;
    latitude: number;
    longitude: number;
    image?: string | null;
    floor: number;
    categoryId: string;
    category?: CategoryEntity;
    createdAt: Date;
    updatedAt: Date;
    constructor(partial: Partial<BuildingEntity>);
}
