#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * OpenAPI to TypeScript Schema Generator v2
 * Improved version with better nested interface handling
 */

class OpenAPIToSchemaV2 {
  constructor(openapiPath, outputPath) {
    this.openapiPath = openapiPath;
    this.outputPath = outputPath;
    this.openapi = null;
    this.allInterfaces = new Map();
    this.globalInterfaces = new Set();
  }

  async generate() {
    try {
      console.log(`Reading OpenAPI file: ${this.openapiPath}`);
      const content = fs.readFileSync(this.openapiPath, 'utf8');
      this.openapi = JSON.parse(content);
      
      console.log(`OpenAPI version: ${this.openapi.openapi}`);
      console.log(`API Title: ${this.openapi.info?.title}`);
      console.log(`API Version: ${this.openapi.info?.version}`);

      this.parseComponents();
      this.parsePaths();
      this.generateOutput();

      console.log(`✅ Schema file generated: ${this.outputPath}`);
      console.log(`📊 Generated ${this.globalInterfaces.size} global interfaces`);
      console.log(`🔍 Found ${this.allInterfaces.size} total interface definitions`);
      
    } catch (error) {
      console.error('❌ Error generating schema:', error.message);
      process.exit(1);
    }
  }

  parseComponents() {
    if (!this.openapi.components?.schemas) return;

    console.log('🔍 Parsing component schemas...');
    
    for (const [name, schema] of Object.entries(this.openapi.components.schemas)) {
      const interfaceDef = this.convertSchemaToInterface(name, schema);
      this.globalInterfaces.add(interfaceDef);
      this.allInterfaces.set(name, interfaceDef);
    }
  }

  parsePaths() {
    if (!this.openapi.paths) return;

    console.log('🔍 Parsing API paths...');
    
    for (const [path, pathItem] of Object.entries(this.openapi.paths)) {
      for (const [method, operation] of Object.entries(pathItem)) {
        if (typeof operation !== 'object' || !operation.responses) continue;
        
        const operationId = operation.operationId || this.generateOperationId(method, path);
        this.parseOperationResponses(operationId, operation.responses);
      }
    }
  }

  parseOperationResponses(operationId, responses) {
    for (const [statusCode, response] of Object.entries(responses)) {
      if (!response.content?.['application/json']?.schema) continue;
      
      const schema = response.content['application/json'].schema;
      const typeName = `${this.toPascalCase(operationId)}Response${statusCode}`;
      
      const interfaceDef = this.convertSchemaToInterface(typeName, schema);
      this.globalInterfaces.add(interfaceDef);
      this.allInterfaces.set(typeName, interfaceDef);
    }
  }

  convertSchemaToInterface(name, schema, processedSchemas = new Set()) {
    if (processedSchemas.has(name)) {
      return `export interface ${this.toPascalCase(name)} {
  // Circular reference - see ${this.toPascalCase(name)} definition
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
        ? this.convertSchemaToTypeScript(schema.items, processedSchemas)
        : 'any';
      return `export type ${this.toPascalCase(name)} = ${itemType}[];`;
    }

    if (schema.enum) {
      return `export type ${this.toPascalCase(name)} = ${schema.enum.map(val => `'${val}'`).join(' | ')};`;
    }

    if (schema.oneOf) {
      const types = schema.oneOf.map((s, i) => this.convertSchemaToTypeScript(s, processedSchemas));
      return `export type ${this.toPascalCase(name)} = ${types.join(' | ')};`;
    }

    if (schema.allOf) {
      const types = schema.allOf.map((s, i) => this.convertSchemaToTypeScript(s, processedSchemas));
      return `export type ${this.toPascalCase(name)} = ${types.join(' & ')};`;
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
      // For inline objects, generate a simple object type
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

    if (schema.oneOf) {
      return schema.oneOf.map(s => this.convertSchemaToTypeScript(s, processedSchemas)).join(' | ');
    }

    if (schema.allOf) {
      return schema.allOf.map(s => this.convertSchemaToTypeScript(s, processedSchemas)).join(' & ');
    }

    return this.getTypeScriptType(schema.type, schema.format);
  }

  getTypeScriptType(type, format) {
    const typeMap = {
      'string': 'string',
      'integer': 'number',
      'number': 'number',
      'boolean': 'boolean',
      'object': 'object',
      'array': 'any[]'
    };

    if (format === 'date-time') return 'string'; // Date as ISO string
    if (format === 'date') return 'string'; // Date as ISO string
    if (format === 'int32') return 'number';
    if (format === 'int64') return 'number';
    if (format === 'float') return 'number';
    if (format === 'double') return 'number';
    if (format === 'byte') return 'string';
    if (format === 'binary') return 'Buffer';

    return typeMap[type] || 'any';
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

  generateOutput() {
    let output = `/**
 * Generated TypeScript Schema from OpenAPI
 * Source: ${this.openapiPath}
 * Generated: ${new Date().toISOString()}
 * OpenAPI Version: ${this.openapi.openapi}
 * API Title: ${this.openapi.info?.title}
 * API Version: ${this.openapi.info?.version}
 */

`;

    // Add global interfaces
    if (this.globalInterfaces.size > 0) {
      output += '// Global Type Definitions\n';
      for (const interfaceDef of this.globalInterfaces) {
        output += interfaceDef + '\n\n';
      }
    }

    // Add utility types
    output += this.generateUtilityTypes();

    fs.writeFileSync(this.outputPath, output);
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

export type Genre = {
  id: number;
  name: string;
};

export type ProductionCompany = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

export type ProductionCountry = {
  iso_3166_1: string;
  name: string;
};

export type SpokenLanguage = {
  english_name: string;
  iso_639_1: string;
  name: string;
};
`;
  }
}

// CLI Usage
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.length < 1) {
    console.log('Usage: node openapi-to-schema-v2.js <openapi-file> [output-file]');
    console.log('Example: node openapi-to-schema-v2.js TMDBM-openapi.json tmdb-schemas-v2.ts');
    process.exit(1);
  }

  const inputFile = args[0];
  const outputFile = args[1] || 'generated-schema.ts';
  
  const generator = new OpenAPIToSchemaV2(inputFile, outputFile);
  generator.generate();
}

module.exports = OpenAPIToSchemaV2;