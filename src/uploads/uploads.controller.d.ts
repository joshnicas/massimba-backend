import { UploadsService } from './uploads.service';
import { File as MulterFile } from 'multer';
export declare class UploadsController {
    private readonly uploadsService;
    constructor(uploadsService: UploadsService);
    uploadImage(file: MulterFile): {
        fileName: any;
        publicUrl: string;
    };
}
