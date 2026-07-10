import { JwtService } from '@nestjs/jwt';
import { AdminService } from '../admin/admin.service';
import { LoginDto } from './dto/login.dto';
import { RegisterAdminDto } from './dto/register-admin.dto';
export declare class AuthService {
    private readonly adminService;
    private readonly jwtService;
    constructor(adminService: AdminService, jwtService: JwtService);
    login(loginDto: LoginDto): Promise<{
        accessToken: string;
        admin: import("../admin/entities/admin.entity").AdminEntity;
    }>;
    register(registerAdminDto: RegisterAdminDto): Promise<{
        accessToken: string;
        admin: import("../admin/entities/admin.entity").AdminEntity;
    }>;
}
