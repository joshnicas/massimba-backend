import { ConfigService } from '@nestjs/config';
import { AdminService } from '../../admin/admin.service';
import { JwtPayload } from '../types/jwt-payload.type';
declare const JwtStrategy_base: new (...args: any) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    private readonly configService;
    private readonly adminService;
    constructor(configService: ConfigService, adminService: AdminService);
    validate(payload: JwtPayload): Promise<import("../../admin/entities/admin.entity").AdminEntity>;
}
export {};
