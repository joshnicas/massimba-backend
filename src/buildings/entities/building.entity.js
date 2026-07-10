"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BuildingEntity = void 0;
class BuildingEntity {
    id;
    name;
    description;
    latitude;
    longitude;
    image;
    floor;
    categoryId;
    category;
    createdAt;
    updatedAt;
    constructor(partial) {
        Object.assign(this, partial);
    }
}
exports.BuildingEntity = BuildingEntity;
//# sourceMappingURL=building.entity.js.map