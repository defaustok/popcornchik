#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * OpenAPI Toolkit - Comprehensive OpenAPI Parser and Generator
 * Features:
 * - Generate TypeScript schemas
 * - Generate API client code
 * - Generate API documentation
 * - Extract endpoints information
 */

class OpenAPIToolkit {
  constructor(openapiPath, options = {}) {
    this.openapiPath = openapiPath;
    this.options = {
      outputDir: options.outputDir || './generated-api',
      generateClient: options.generateClient !== false,
      generateSchemas: options.generateSchemas !== false,
      generateDocs: options.generateDocs !== false,
      ...options
    };
    this.openapi = null;
    this.endpoints = [];
    this.schemas = new Map();
  }

  async generateAll() {
    try {
      console.log(`🚀 Starting OpenAPI toolkit...`);
      console.log(`📄 Input file: ${this.openapiPath}`);
      
      await this.loadOpenAPI();
      await this.createOutputDirectory();
      
      if (this.options.generateSchemas) {
        await this.generateTypeScriptSchemas();
      }
      
      if (this.options.generateClient) {
        await this.generateAPIClient();
      }
      
      if (this.options.generateDocs) {
        await this.generateAPIDocumentation();
      }
      
      await this.generateEndpointSummary();
      
      console.log(`✅ All files generated successfully!`);
      console.log(`📁 Output directory: ${this.options.outputDir}`);
      
    } catch (error) {
      console.error('❌ Error in OpenAPI toolkit:', error.message);
      process.exit(1);
    }
  }

  async loadOpenAPI() {
    console.log('📖 Loading OpenAPI file...');
    const content = fs.readFileSync(this.openapiPath, 'utf8');
    this.openapi = JSON.parse(content);
    
    console.log(`✅ OpenAPI ${this.openapi.openapi} loaded successfully`);
    console.log(`📊 API: ${this.openapi.info?.title} v${this.openapi.info?.version}`);
    console.log(`🔍 Found ${Object.keys(this.openapi.paths || {}).length} paths`);
  }

  async createOutputDirectory() {
    if (!fs.existsSync(this.options.outputDir)) {
      fs.mkdirSync(this.options.outputDir, { recursive: true });
      console.log(`📁 Created output directory: ${this.options.outputDir}`);
    }
  }

  async generateTypeScriptSchemas() {
    console.log('📝 Generating TypeScript schemas...');
    
    let schemasContent = `/**
 * Generated TypeScript Schemas
 * Source: ${path.basename(this.openapiPath)}
 * Generated: ${new Date().toISOString()}
 * API: ${this.openapi.info?.title} v${this.openapi.info?.version}
 */

`;

    // Generate schemas from components
    if (this.openapi.components?.schemas) {
      schemasContent += '// Component Schemas\n';
      for (const [name, schema] of Object.entries(this.openapi.components.schemas)) {
        const interfaceDef = this.generateInterface(name, schema);
        schemasContent += interfaceDef + '\n\n';
      }
    }

    // Generate response types from paths
    schemasContent += '// Response Types\n';
    for (const [path, pathItem] of Object.entries(this.openapi.paths || {})) {
      for (const [method, operation] of Object.entries(pathItem)) {
        if (typeof operation !== 'object' || !operation.responses) continue;
        
        const operationId = operation.operationId || this.generateOperationId(method, path);
        
        for (const [statusCode, response] of Object.entries(operation.responses)) {
          if (!response.content?.['application/json']?.schema) continue;
          
          const schema = response.content['application/json'].schema;
          const typeName = `${this.toPascalCase(operationId)}Response${statusCode}`;
          
          const interfaceDef = this.generateInterface(typeName, schema);
          schemasContent += interfaceDef + '\n\n';
        }
      }
    }

    // Add utility types
    schemasContent += this.generateUtilityTypes();

    const schemasPath = path.join(this.options.outputDir, 'schemas.ts');
    fs.writeFileSync(schemasPath, schemasContent);
    console.log(`✅ Schemas generated: ${schemasPath}`);
  }

  async generateAPIClient() {
    console.log('🔧 Generating API client...');
    
    let clientContent = `/**
 * Generated API Client
 * Source: ${path.basename(this.openapiPath)}
 * Generated: ${new Date().toISOString()}
 * API: ${this.openapi.info?.title} v${this.openapi.info?.version}
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

export class APIClient {
  private client: AxiosInstance;
  private baseURL: string;

  constructor(baseURL: string = '${this.openapi.servers?.[0]?.url || 'https://api.example.com'}', apiKey?: string) {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey && { 'Authorization': \`Bearer \${apiKey}\` })
      }
    });
  }

  // Set authentication token
  setAuthToken(token: string): void {
    this.client.defaults.headers.common['Authorization'] = \`Bearer \${token}\`;
  }

  // Generic request method
  async request<T = any>(config: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.client.request(config);
      return response.data;
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

`;

    // Generate endpoint methods
    for (const [path, pathItem] of Object.entries(this.openapi.paths || {})) {
      for (const [method, operation] of Object.entries(pathItem)) {
        if (typeof operation !== 'object') continue;
        
        const methodName = this.generateMethodName(method, path, operation.operationId);
        const returnType = this.generateReturnType(operation);
        const params = this.generateMethodParams(operation, path);
        const url = this.generateUrl(path, operation);
        
        clientContent += `  // ${operation.summary || method.toUpperCase() + ' ' + path}\n`;
        clientContent += `  async ${methodName}(${params}): Promise<${returnType}> {\n`;
        clientContent += `    return this.request({\n`;
        clientContent += `      method: '${method.toUpperCase()}',\n`;
        clientContent += `      url: \`${url}\`,\n`;
        
        if (method === 'post' || method === 'put' || method === 'patch') {
          clientContent += `      data: body\n`;
        }
        
        clientContent += `    });\n`;
        clientContent += `  }\n\n`;
      }
    }

    clientContent += `}\n\n`;
    clientContent += `export default APIClient;\n`;

    const clientPath = path.join(this.options.outputDir, 'client.ts');
    fs.writeFileSync(clientPath, clientContent);
    console.log(`✅ API Client generated: ${clientPath}`);
  }

  async generateAPIDocumentation() {
    console.log('📚 Generating API documentation...');
    
    let docsContent = `# API Documentation\n\n`;
    docsContent += `**Generated:** ${new Date().toISOString()}\n`;
    docsContent += `**API:** ${this.openapi.info?.title} v${this.openapi.info?.version}\n`;
    docsContent += `**Description:** ${this.openapi.info?.description || 'No description provided'}\n\n`;
    
    docsContent += `## Base URL\n`;
    docsContent += `\`\`\`\n`;
    docsContent += `${this.openapi.servers?.[0]?.url || 'https://api.example.com'}\n`;
    docsContent += `\`\`\`\n\n`;
    
    docsContent += `## Authentication\n`;
    if (this.openapi.components?.securitySchemes) {
      for (const [name, scheme] of Object.entries(this.openapi.components.securitySchemes)) {
        docsContent += `### ${name}\n`;
        docsContent += `- **Type:** ${scheme.type}\n`;
        docsContent += `- **In:** ${scheme.in || 'N/A'}\n`;
        docsContent += `- **Name:** ${scheme.name || 'N/A'}\n\n`;
      }
    } else {
      docsContent += `No authentication specified.\n\n`;
    }
    
    docsContent += `## Endpoints\n\n`;
    
    for (const [path, pathItem] of Object.entries(this.openapi.paths || {})) {
      for (const [method, operation] of Object.entries(pathItem)) {
        if (typeof operation !== 'object') continue;
        
        docsContent += `### ${method.toUpperCase()} ${path}\n`;
        docsContent += `**Summary:** ${operation.summary || 'No summary'}\n`;
        docsContent += `**Description:** ${operation.description || 'No description'}\n\n`;
        
        if (operation.parameters?.length > 0) {
          docsContent += `**Parameters:**\n`;
          for (const param of operation.parameters) {
            docsContent += `- **${param.name}** (${param.in}): ${param.description || 'No description'}\n`;
          }
          docsContent += `\n`;
        }
        
        if (operation.responses) {
          docsContent += `**Responses:**\n`;
          for (const [statusCode, response] of Object.entries(operation.responses)) {
            docsContent += `- **${statusCode}**: ${response.description || 'No description'}\n`;
          }
          docsContent += `\n`;
        }
      }
    }

    const docsPath = path.join(this.options.outputDir, 'API.md');
    fs.writeFileSync(docsPath, docsContent);
    console.log(`✅ API Documentation generated: ${docsPath}`);
  }

  async generateEndpointSummary() {
    console.log('📊 Generating endpoint summary...');
    
    let summaryContent = `/**
 * API Endpoint Summary
 * Generated: ${new Date().toISOString()}
 * API: ${this.openapi.info?.title} v${this.openapi.info?.version}
 */

export const API_ENDPOINTS = {\n`;
    
    for (const [path, pathItem] of Object.entries(this.openapi.paths || {})) {
      for (const [method, operation] of Object.entries(pathItem)) {
        if (typeof operation !== 'object') continue;
        
        const operationId = operation.operationId || this.generateOperationId(method, path);
        const summary = operation.summary || `${method.toUpperCase()} ${path}`;
        
        summaryContent += `  ${this.toCamelCase(operationId)}: {\n`;
        summaryContent += `    method: '${method.toUpperCase()}',\n`;
        summaryContent += `    path: '${path}',\n`;
        summaryContent += `    summary: '${summary.replace(/'/g, "\\'")}',\n`;
        summaryContent += `    operationId: '${operationId}'\n`;
        summaryContent += `  },\n`;
      }
    }
    
    summaryContent += `} as const;\n\n`;
    summaryContent += `export type APIEndpoint = typeof API_ENDPOINTS[keyof typeof API_ENDPOINTS];\n`;

    const summaryPath = path.join(this.options.outputDir, 'endpoints.ts');
    fs.writeFileSync(summaryPath, summaryContent);
    console.log(`✅ Endpoint summary generated: ${summaryPath}`);
  }

  // Helper methods
  generateInterface(name, schema, processedSchemas = new Set()) {
    if (processedSchemas.has(name)) {
      return `export interface ${this.toPascalCase(name)} {
  // Circular reference
}`;
    }
    processedSchemas.add(name);

    if (schema.$ref) {
      const refName = schema.$ref.split('/').pop();
      return `export type ${this.toPascalCase(name)} = ${this.toPascalCase(refName)};`;
    }

    if (schema.type === 'object' || schema.properties) {
      return this.generateInterfaceDefinition(name, schema, processedSchemas);
    }

    if (schema.type === 'array') {
      const itemType = schema.items 
        ? this.generateInterface(`${name}Item`, schema.items, processedSchemas)
        : 'any';
      return `export type ${this.toPascalCase(name)} = ${itemType.replace('export interface', 'interface').replace('export type', 'type')}[];`;
    }

    if (schema.enum) {
      return `export type ${this.toPascalCase(name)} = ${schema.enum.map(val => `'${val}'`).join(' | ')};`;
    }

    const tsType = this.getTypeScriptType(schema.type, schema.format);
    return `export type ${this.toPascalCase(name)} = ${tsType};`;
  }

  generateInterfaceDefinition(name, schema, processedSchemas) {
    let interfaceStr = `export interface ${this.toPascalCase(name)} {\n`;
    
    if (schema.properties) {
      for (const [propName, propSchema] of Object.entries(schema.properties)) {
        const isRequired = schema.required?.includes(propName);
        const tsType = this.convertSchemaToTypeScript(propSchema, processedSchemas);
        const optional = isRequired ? '' : '?';
        const description = propSchema.description ? ` // ${propSchema.description}` : '';
        
        interfaceStr += `  ${propName}${optional}: ${tsType};${description}\n`;
      }
    }
    
    interfaceStr += '}';
    return interfaceStr;
  }

  convertSchemaToTypeScript(schema, processedSchemas = new Set()) {
    if (schema.$ref) {
      const refName = schema.$ref.split('/').pop();
      return this.toPascalCase(refName);
    }

    if (schema.type === 'object' || schema.properties) {
      let objType = '{\n';
      if (schema.properties) {
        for (const [propName, propSchema] of Object.entries(schema.properties)) {
          const isRequired = schema.required?.includes(propName);
          const tsType = this.convertSchemaToTypeScript(propSchema, processedSchemas);
          const optional = isRequired ? '' : '?';
          objType += `    ${propName}${optional}: ${tsType};\n`;
        }
      }
      objType += '  }';
      return objType;
    }

    if (schema.type === 'array') {
      const itemType = schema.items 
        ? this.convertSchemaToTypeScript(schema.items, processedSchemas)
        : 'any';
      return `${itemType}[]`;
    }

    if (schema.enum) {
      return schema.enum.map(val => `'${val}'`).join(' | ');
    }

    return this.getTypeScriptType(schema.type, schema.format);
  }

  getTypeScriptType(type, format) {
    if (format === 'date-time' || format === 'date') return 'string';
    if (format === 'int32' || format === 'int64') return 'number';
    if (format === 'float' || format === 'double') return 'number';
    
    const typeMap = {
      'string': 'string',
      'integer': 'number',
      'number': 'number',
      'boolean': 'boolean',
      'object': 'object',
      'array': 'any[]'
    };

    return typeMap[type] || 'any';
  }

  generateMethodName(method, path, operationId) {
    if (operationId) {
      return this.toCamelCase(operationId);
    }
    const cleanPath = path.replace(/[{}]/g, '').replace(/\//g, '_');
    return `${method}${this.toPascalCase(cleanPath)}`;
  }

  generateReturnType(operation) {
    const successResponse = operation.responses?.['200'] || operation.responses?.['201'];
    if (successResponse?.content?.['application/json']?.schema) {
      return 'any'; // You could generate specific types here
    }
    return 'any';
  }

  generateMethodParams(operation, path) {
    const params = [];
    
    // Path parameters
    if (operation.parameters) {
      for (const param of operation.parameters) {
        if (param.in === 'path') {
          params.push(`${param.name}: ${this.getTypeScriptType(param.schema?.type, param.schema?.format)}`);
        } else if (param.in === 'query') {
          params.push(`${param.name}?: ${this.getTypeScriptType(param.schema?.type, param.schema?.format)}`);
        }
      }
    }
    
    // Request body for POST/PUT/PATCH
    const methodsWithBody = ['post', 'put', 'patch'];
    if (methodsWithBody.includes(operation.method) && operation.requestBody) {
      params.push('body: any');
    }
    
    return params.join(', ');
  }

  generateUrl(path, operation) {
    let url = path;
    if (operation.parameters) {
      for (const param of operation.parameters) {
        if (param.in === 'path') {
          url = url.replace(`{${param.name}}`, `\${${param.name}}`);
        }
      }
    }
    
    if (operation.parameters?.some(p => p.in === 'query')) {
      url += '?';
      const queryParams = operation.parameters.filter(p => p.in === 'query');
      url += queryParams.map(p => `\${${p.name} ? \`${p.name}=\${${p.name}}&\` : ''}`).join(' + ');
      url = url.replace(/&$/, '');
    }
    
    return url;
  }

  generateOperationId(method, path) {
    const cleanPath = path.replace(/[{}]/g, '').replace(/\//g, '_');
    return `${method}_${cleanPath}`;
  }

  toPascalCase(str) {
    return str.replace(/[^a-zA-Z0-9]/g, '_')
      .split('_')
      .filter(word => word.length > 0)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join('');
  }

  toCamelCase(str) {
    const pascalCase = this.toPascalCase(str);
    return pascalCase.charAt(0).toLowerCase() + pascalCase.slice(1);
  }

  generateUtilityTypes() {
    return `// Utility Types
export type APIResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  status_code?: number;
  status_message?: string;
};

export type PaginatedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export type SortBy = 'created_at.asc' | 'created_at.desc' | 'popularity.asc' | 'popularity.desc' | 'vote_average.asc' | 'vote_average.desc';

export type MediaType = 'movie' | 'tv' | 'person';

export type TimeWindow = 'day' | 'week';
`;
  }
}

// CLI Usage
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.length < 1) {
    console.log('Usage: node openapi-toolkit.js <openapi-file> [options]');
    console.log('Options:');
    console.log('  --output-dir <path>     Output directory (default: ./generated-api)');
    console.log('  --no-client             Skip API client generation');
    console.log('  --no-schemas            Skip schema generation');
    console.log('  --no-docs               Skip documentation generation');
    console.log('');
    console.log('Example: node openapi-toolkit.js TMDBM-openapi.json --output-dir ./tmdb-api');
    process.exit(1);
  }

  const inputFile = args[0];
  const options = {};
  
  // Parse command line options
  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--output-dir' && i + 1 < args.length) {
      options.outputDir = args[++i];
    } else if (args[i] === '--no-client') {
      options.generateClient = false;
    } else if (args[i] === '--no-schemas') {
      options.generateSchemas = false;
    } else if (args[i] === '--no-docs') {
      options.generateDocs = false;
    }
  }
  
  const toolkit = new OpenAPIToolkit(inputFile, options);
  toolkit.generateAll();
}

module.exports = OpenAPIToolkit;