import { TorrentsService } from './torrents/torrents.service';
export declare class CacheController {
    private readonly torrents;
    constructor(torrents: TorrentsService);
    stats(): Promise<{
        success: boolean;
        memoryRSS_MB: number;
        limitMB: number;
        usagePercent: number;
    }>;
    clearAll(): Promise<{
        success: boolean;
        message: string;
        destroyedTorrents: number;
        freedFromTorrents: number;
        freedFromTorrentsFormatted: string;
    }>;
    clearOld(days?: number): Promise<{
        deletedFiles: number;
        deletedSize: number;
        deletedSizeFormatted: string;
        success: boolean;
    }>;
    debug(): Promise<{
        existingDirs: string[];
        dirContents: Record<string, any>;
        clientInfo: any;
        processInfo: any;
        success: boolean;
    }>;
}
