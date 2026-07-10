"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createImageUploadOptions = createImageUploadOptions;
exports.buildPublicUploadPath = buildPublicUploadPath;
const fs_1 = require("fs");
const multer_1 = require("multer");
const path_1 = require("path");
const allowedMimeTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
function createImageUploadOptions(folder) {
    const destination = (0, path_1.join)(process.cwd(), 'uploads', folder);
    if (!(0, fs_1.existsSync)(destination)) {
        (0, fs_1.mkdirSync)(destination, { recursive: true });
    }
    return {
        storage: (0, multer_1.diskStorage)({
            destination,
            filename: (_request, file, callback) => {
                const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
                callback(null, `${uniqueSuffix}${(0, path_1.extname)(file.originalname).toLowerCase()}`);
            },
        }),
        fileFilter: (_request, file, callback) => {
            callback(null, allowedMimeTypes.has(file.mimetype));
        },
        limits: {
            fileSize: 5 * 1024 * 1024,
        },
    };
}
function buildPublicUploadPath(folder, fileName) {
    return `/uploads/${folder}/${fileName}`.replace(/\\/g, '/');
}
//# sourceMappingURL=uploads.utils.js.map