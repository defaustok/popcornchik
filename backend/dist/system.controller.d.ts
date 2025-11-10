import { TorrentsService } from './torrents/torrents.service';
export declare class SystemController {
    private readonly torrents;
    constructor(torrents: TorrentsService);
    health(): {
        status: string;
        uptime: number;
        memory: {
            heapUsed: number;
            rss: number;
            external: number;
            enterprise: {
                heapUsed: number;
                heapTotal: number;
                heapUsedPercent: number;
                rss: number;
                external: number;
                arrayBuffers: number;
                totalSystemMemory: any;
                activeStreams: number;
                memoryPressure: boolean;
            };
        };
        torrents: any;
        warnings: {
            memory: any;
            api: any;
        };
        highMemory: any;
        enterprise: {
            degradationLevel: string;
            cacheStats: import("./torrents/enterprise-cache-manager").CacheStats;
            streamCount: number;
            memoryPressure: boolean;
        };
        timestamp: number;
    };
    disk(): Promise<{
        stdout: string;
        stderr: string;
    }>;
}
