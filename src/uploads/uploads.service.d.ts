export declare class UploadsService {
    imageUploadOptions(folder: string): {
        storage: any;
        fileFilter: (_request: unknown, file: MulterFile, callback: (error: Error | null, acceptFile: boolean) => void) => void;
        limits: {
            fileSize: number;
        };
    };
    getPublicPath(folder: string, fileName: string): string;
}
