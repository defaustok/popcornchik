import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { PrismaService } from './db/prisma.service';
import * as fs from 'fs';
import * as path from 'path';
import { json } from 'express';

// Fix BigInt serialization for JSON
(BigInt.prototype as any).toJSON = function () {
  return this.toString();
};
// Load environment variables if dotenv is available
try {
  require('dotenv').config();
} catch {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Ensure Prisma can gracefully shut down the Nest app
  try {
    const prisma = app.get(PrismaService);
    await prisma.enableShutdownHooks(app);
  } catch {}

  // CORS configuration for frontend communication
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
  const frontendPort = process.env.FRONTEND_PORT || '3001';
  
  app.enableCors({
    origin: [
      frontendUrl,
      `http://localhost:${frontendPort}`,
      `http://127.0.0.1:${frontendPort}`,
      'http://localhost:3000', // Keep existing port for compatibility
      'http://127.0.0.1:3000',
      true // Allow all origins in development (can be restricted in production)
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-Requested-With',
      'Accept',
      'Origin',
      'X-API-Key',
    ],
    exposedHeaders: ['Authorization'],
    optionsSuccessStatus: 200,
    preflightContinue: false,
  });

  // Swagger/OpenAPI Configuration
  const config = new DocumentBuilder()
    .setTitle('Seedbox Lite API')
    .setDescription(
      `
      Comprehensive API documentation for Seedbox Lite - A modern torrent streaming platform.
      
      ## Features
      - 🎬 Video streaming with multiple quality options
      - 🌍 Multi-language support (EN, RU, UK)
      - 📺 TMDB integration for movie/TV show metadata
      - 🔍 Advanced search and filtering
      - 📱 Responsive design
      - 🔐 JWT authentication
      - 📊 Admin dashboard
      
      ## Authentication
      
      ### JWT Authentication (Recommended)
      Most endpoints require JWT authentication. Include the token in the Authorization header:
      \`\`\`
      Authorization: Bearer <your-jwt-token>
      \`\`\`
      
      ### Email/Password Authentication (For Swagger UI)
      You can also authenticate using your email and password directly in Swagger UI:
      1. Click the "Authorize" button above
      2. Select "Email/Password Authentication"
      3. Enter your email and password
      4. Swagger will automatically obtain a JWT token for you
      
      ## Localization
      Many endpoints support localization via the \`lang\` query parameter:
      - \`en-US\` - English (default)
      - \`ru-RU\` - Russian
      - \`uk-UK\` - Ukrainian
      
      ## Rate Limiting
      API requests are rate-limited to prevent abuse. Limits vary by endpoint.
      
      ## Error Handling
      All endpoints return consistent error responses with appropriate HTTP status codes.
    `,
    )
    .setVersion('1.0')
    .setContact(
      'Support',
      'https://github.com/your-repo',
      'support@seedbox-lite.com',
    )
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .setExternalDoc(
      'GitHub Repository',
      'https://github.com/your-repo/seedbox-lite',
    )
    .setTermsOfService('https://your-terms-of-service.com')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addBasicAuth(
      {
        type: 'http',
        scheme: 'basic',
        name: 'Email/Password',
        description:
          'Authenticate using email and password. This will automatically call the login endpoint and use the returned JWT token.',
        in: 'header',
      },
      'email-password-auth',
    )
    .addServer(
      `http://localhost:${process.env.SERVER_PORT || 3000}`,
      'Local Development',
    )
    .addServer('https://api.seedbox-lite.com', 'Production')
    .addServer('https://staging-api.seedbox-lite.com', 'Staging')
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
    deepScanRoutes: true,
  });

  // Custom Swagger UI options
  const customOptions = {
    customSiteTitle: 'Seedbox Lite API Documentation',
    customCss: `
      .swagger-ui .topbar { background-color: #2c3e50; }
      .swagger-ui .topbar .download-url-wrapper { display: none; }
      .swagger-ui .info .title { color: #2c3e50; font-size: 2.5em; }
      .swagger-ui .info .description { color: #34495e; }
      .swagger-ui .scheme-container { background: #ecf0f1; }
      .swagger-ui .opblock.opblock-get { background: #e8f5e8; border-color: #4caf50; }
      .swagger-ui .opblock.opblock-post { background: #e3f2fd; border-color: #2196f3; }
      .swagger-ui .opblock.opblock-put { background: #fff3e0; border-color: #ff9800; }
      .swagger-ui .opblock.opblock-delete { background: #ffebee; border-color: #f44336; }
    `,
    customJs: `
      // Add custom JavaScript for better UX and email/password authentication
      window.addEventListener('load', function() {
        // Auto-expand operations
        document.querySelectorAll('.opblock-summary').forEach(function(elem) {
          elem.click();
        });
        
        // Custom email/password authentication handler
        const originalAuthorize = window.ui.authActions.authorize;
        window.ui.authActions.authorize = function(auth) {
          // Check if this is email-password auth
          if (auth['email-password-auth'] && auth['email-password-auth'].value) {
            const basicAuth = auth['email-password-auth'].value;
            // Decode base64 credentials
            const decoded = atob(basicAuth.split(' ')[1]);
            const [email, password] = decoded.split(':');
            
            // Make login request using existing login endpoint
            fetch('/api/auth/login', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ email, password })
            })
            .then(response => response.json())
            .then(data => {
              if (data.success && data.token) {
                // Store the JWT token
                const jwtAuth = {
                  'JWT-auth': {
                    name: 'JWT-auth',
                    schema: {
                      type: 'apiKey',
                      in: 'header',
                      name: 'Authorization',
                      description: 'JWT token'
                    },
                    value: 'Bearer ' + data.token
                  }
                };
                // Authorize with JWT token instead
                originalAuthorize.call(this, jwtAuth);
                alert('✅ Authentication successful! You are now logged in.');
              } else {
                alert('❌ Authentication failed: ' + (data.error || 'Invalid credentials'));
              }
            })
            .catch(error => {
              console.error('Authentication error:', error);
              alert('❌ Authentication error: ' + error.message);
            });
          } else {
            // For regular JWT auth, use original method
            originalAuthorize.call(this, auth);
          }
        };
      });
    `,
  };

  SwaggerModule.setup('api/docs', app, document, customOptions);
  console.log(
    `📚 Swagger documentation available at: http://localhost:${process.env.SERVER_PORT || 3000}/api/docs`,
  );

  // Expose raw OpenAPI JSON document using Express middleware
  app.use('/api/openapi.json', (req: any, res: any) => {
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(document);
  });
  console.log(
    `📄 OpenAPI JSON available at: http://localhost:${process.env.SERVER_PORT || 3000}/api/openapi.json`,
  );

  // Request limiter middleware (port of Express requestLimiter)
  const apiLimiterConfig = {
    maxConcurrentRequests: Number(process.env.MAX_CONCURRENT_REQUESTS || 300),
    maxRequestsPerIP: Number(process.env.MAX_REQUESTS_PER_IP || 1000),
    requestTimeout: Number(process.env.API_REQUEST_TIMEOUT || 100000),
    logLevel: Number(process.env.API_LIMITER_LOG_LEVEL || 1),
  };
  const activeRequests: { count: number; byIP: Record<string, number> } = {
    count: 0,
    byIP: {},
  };
  app.use((req: any, res: any, next: any) => {
    if (!req.path.startsWith('/api/')) return next();
    // Skip static assets
    if (req.path.includes('.') || req.path.startsWith('/assets/'))
      return next();

    const clientIP = req.ip || req.connection?.remoteAddress || 'unknown';
    activeRequests.byIP[clientIP] = (activeRequests.byIP[clientIP] || 0) + 1;
    activeRequests.count++;

    // Per-request timeout
    const timeoutId = setTimeout(() => {
      if (apiLimiterConfig.logLevel > 0) {
        console.log(
          `⏱️ Request timeout for ${req.originalUrl || req.path} from ${clientIP}`,
        );
      }
      if (!res.headersSent) {
        res.status(504).json({
          error: 'Request timeout',
          message: 'Your request took too long to process',
        });
      }
    }, apiLimiterConfig.requestTimeout);

    // Hard reject if well above capacity
    if (activeRequests.count > apiLimiterConfig.maxConcurrentRequests * 1.5) {
      activeRequests.count--;
      activeRequests.byIP[clientIP] = Math.max(
        0,
        (activeRequests.byIP[clientIP] || 1) - 1,
      );
      clearTimeout(timeoutId);
      if (apiLimiterConfig.logLevel > 0) {
        console.log(
          `🛑 Request limit exceeded: ${activeRequests.count}/${apiLimiterConfig.maxConcurrentRequests} active requests`,
        );
      }
      return res.status(429).json({
        error: 'Too many requests',
        message: 'Server is currently busy. Please try again later.',
      });
    }

    // If at/above capacity, apply per-IP rejection
    if (
      activeRequests.count > apiLimiterConfig.maxConcurrentRequests &&
      activeRequests.byIP[clientIP] > apiLimiterConfig.maxRequestsPerIP
    ) {
      activeRequests.count--;
      activeRequests.byIP[clientIP] = Math.max(
        0,
        (activeRequests.byIP[clientIP] || 1) - 1,
      );
      clearTimeout(timeoutId);
      return res.status(429).json({
        error: 'Too many requests',
        message: 'You have too many pending requests. Please try again later.',
      });
    }

    const cleanup = () => {
      clearTimeout(timeoutId);
      activeRequests.count = Math.max(0, activeRequests.count - 1);
      activeRequests.byIP[clientIP] = Math.max(
        0,
        (activeRequests.byIP[clientIP] || 0) - 1,
      );
    };
    res.on('finish', cleanup);
    res.on('close', cleanup);
    next();
  });

  // Performance monitoring and global timeout for /api/*
  app.use((req, res, next) => {
    if (!req.path.startsWith('/api/')) return next();
    const isStreamingRoute = req.path.includes('/stream');
    const isLongRunningAdd =
      req.method === 'POST' &&
      (req.path === '/api/torrents' ||
        req.path === '/api/torrents/upload' ||
        req.path.includes('/torrents'));
    const startTime = Date.now();
    let responseSent = false;
    const logResponseTime = () => {
      if (responseSent) return;
      responseSent = true;
      const duration = Date.now() - startTime;
      const isSlowRequest = duration > 1000;
      const debugLevel = process.env.DEBUG === 'true';
      if (isSlowRequest || debugLevel) {
        const routeName = req.path;
        console.log(
          `⏱️ ${isSlowRequest ? '⚠️ SLOW API' : 'API'} ${req.method} ${routeName}: ${duration}ms` +
            (isSlowRequest ? ' - Consider optimization!' : ''),
        );
      }
    };
    res.on('finish', logResponseTime);
    res.on('close', logResponseTime);
    // Do not apply a hard timeout to long-lived streaming or add/upload routes
    if (!isStreamingRoute && !isLongRunningAdd) {
      res.setTimeout(1000000, () => {
        console.log(`⏱️ ⚠️ Global timeout reached for ${req.path}`);
        if (!res.headersSent) {
          res.status(503).send({
            error: 'Request timeout',
            message: 'Server is busy, please try again later',
          });
        }
      });
    }
    next();
  });

  // JSON body parsing (align with express.json())
  app.use(json());

  // Ensure uploads/ exists
  const uploadsDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    console.log('📁 Created uploads directory');
  }

  const PORT = Number(process.env.SERVER_PORT ?? 3000);
  await app.listen(PORT, '0.0.0.0');
}
bootstrap();
