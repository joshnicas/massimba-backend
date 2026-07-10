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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BuildingsController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const public_decorator_1 = require("../common/decorators/public.decorator");
const buildings_service_1 = require("./buildings.service");
const create_building_dto_1 = require("./dto/create-building.dto");
const update_building_dto_1 = require("./dto/update-building.dto");
const building_query_dto_1 = require("./dto/building-query.dto");
const uploads_utils_1 = require("../uploads/uploads.utils");
const uploads_service_1 = require("../uploads/uploads.service");
const multer_1 = require("multer");
let BuildingsController = class BuildingsController {
    buildingsService;
    uploadsService;
    constructor(buildingsService, uploadsService) {
        this.buildingsService = buildingsService;
        this.uploadsService = uploadsService;
    }
    findAll(query) {
        return this.buildingsService.findAll(query);
    }
    search(query) {
        return this.buildingsService.search(query);
    }
    findOne(id) {
        return this.buildingsService.findOne(id);
    }
    create(createBuildingDto, file) {
        return this.buildingsService.create({
            ...createBuildingDto,
            image: file ? this.uploadsService.getPublicPath('buildings', file.filename) : createBuildingDto.image,
        });
    }
    update(id, updateBuildingDto, file) {
        return this.buildingsService.update(id, {
            ...updateBuildingDto,
            image: file ? this.uploadsService.getPublicPath('buildings', file.filename) : updateBuildingDto.image,
        });
    }
    remove(id) {
        return this.buildingsService.remove(id);
    }
};
exports.BuildingsController = BuildingsController;
__decorate([
    (0, common_1.Get)(),
    (0, public_decorator_1.Public)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [building_query_dto_1.BuildingQueryDto]),
    __metadata("design:returntype", void 0)
], BuildingsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('search'),
    (0, public_decorator_1.Public)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [building_query_dto_1.BuildingQueryDto]),
    __metadata("design:returntype", void 0)
], BuildingsController.prototype, "search", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, public_decorator_1.Public)(),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BuildingsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image', (0, uploads_utils_1.createImageUploadOptions)('buildings'))),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_building_dto_1.CreateBuildingDto, typeof (_a = typeof multer_1.File !== "undefined" && multer_1.File) === "function" ? _a : Object]),
    __metadata("design:returntype", void 0)
], BuildingsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image', (0, uploads_utils_1.createImageUploadOptions)('buildings'))),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_building_dto_1.UpdateBuildingDto, typeof (_b = typeof multer_1.File !== "undefined" && multer_1.File) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], BuildingsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BuildingsController.prototype, "remove", null);
exports.BuildingsController = BuildingsController = __decorate([
    (0, common_1.Controller)('buildings'),
    __metadata("design:paramtypes", [buildings_service_1.BuildingsService,
        uploads_service_1.UploadsService])
], BuildingsController);
//# sourceMappingURL=buildings.controller.js.map