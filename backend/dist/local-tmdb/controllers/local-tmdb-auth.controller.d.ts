import { LocalTmdbAuthService } from '../services/local-tmdb-auth.service';
export declare class LocalTmdbAuthController {
    private readonly authService;
    constructor(authService: LocalTmdbAuthService);
    createRequestToken(): Promise<{
        success: boolean;
        expires_at: string;
        request_token: string;
    }>;
    createSession(requestToken: string): Promise<{
        success: boolean;
        session_id: string;
    } | {
        status_code: number;
        status_message: string;
    }>;
    deleteSession(sessionId: string): Promise<{
        success: boolean;
    } | {
        status_code: number;
        status_message: string;
    }>;
    validateKey(apiKey: string): Promise<{
        success: boolean;
    } | {
        status_code: number;
        status_message: string;
    }>;
}
