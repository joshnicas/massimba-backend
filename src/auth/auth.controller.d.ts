import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterAdminDto } from './dto/register-admin.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerAdminDto: RegisterAdminDto): Promise<{
        accessToken: string;
        admin: import("../admin/entities/admin.entity").AdminEntity;
    }>;
    login(loginDto: LoginDto): Promise<{
        accessToken: string;
        admin: import("../admin/entities/admin.entity").AdminEntity;
    }>;
}
