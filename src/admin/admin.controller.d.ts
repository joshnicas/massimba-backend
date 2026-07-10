import { AdminEntity } from './entities/admin.entity';
import { AdminService } from './admin.service';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getMe(admin: AdminEntity): Promise<AdminEntity>;
}
