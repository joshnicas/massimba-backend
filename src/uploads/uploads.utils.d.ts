import { File as MulterFile } from 'multer';
export declare function createImageUploadOptions(folder: string): {
    storage: any;
    fileFilter: (_request: unknown, file: MulterFile, callback: (error: Error | null, acceptFile: boolean) => void) => void;
    limits: {
        fileSize: number;
    };
};
export declare function buildPublicUploadPath(folder: string, fileName: string): string;
