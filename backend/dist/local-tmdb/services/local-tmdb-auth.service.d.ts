import { PrismaService } from '../../db/prisma.service';
export declare class LocalTmdbAuthService {
    private prisma;
    constructor(prisma: PrismaService);
    createRequestToken(): Promise<{
        success: boolean;
        expires_at: string;
        request_token: string;
    }>;
    createSession(requestToken: string): Promise<{
        success: boolean;
        session_id: string;
    }>;
    deleteSession(sessionId: string): Promise<{
        success: boolean;
    }>;
    validateKey(apiKey: string): Promise<{
        success: boolean;
    }>;
}
