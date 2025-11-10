import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../db/prisma.service';
export declare class AuthService {
    private readonly jwt;
    private readonly prisma;
    constructor(jwt: JwtService, prisma: PrismaService);
    register(email: string, password: string, name?: string): Promise<{
        user: {
            id: number;
            name: string | null;
            createdAt: Date;
            email: string;
            role: string;
        };
        token: string;
        expiresIn: string;
    }>;
    validateUser(email: string, password: string): Promise<{
        id: number;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        passwordHash: string;
        role: string;
    } | null>;
    issueTokenForUser(user: {
        id: number;
        role?: string;
    }): {
        token: string;
        expiresIn: string;
    };
}
