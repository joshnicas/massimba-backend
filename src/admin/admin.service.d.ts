import { PrismaService } from '../prisma/prisma.service';
import { AdminEntity } from './entities/admin.entity';
export declare class AdminService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(data: {
        username: string;
        email: string;
        password: string;
    }): Promise<AdminEntity>;
    findById(id: string): Promise<AdminEntity>;
    findByCredentials(identifier: string, password: string): Promise<AdminEntity | null>;
    private toEntity;
}
