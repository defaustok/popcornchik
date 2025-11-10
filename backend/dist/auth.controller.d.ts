import { AuthService } from './auth/auth.service';
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    register(email: string, password: string, name: string, res: any): Promise<any>;
    login(email: string, password: string, res: any): Promise<any>;
}
