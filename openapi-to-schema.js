#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * OpenAPI to TypeScript Schema Generator
 * This script parses an OpenAPI 3.x file and generates TypeScript type definitions
 */

class OpenAPIToSchema {
  constructor(openapiPath, outputPath) {
    this.openapiPath = openapiPath;
    this.outputPath = outputPath;
    this.openapi = null;
    this.schemas = new Map();
    this.interfaces = new Set();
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
      console.log(`📊 Generated ${this.interfaces.size} interfaces`);
      console.log(`🔍 Found ${this.schemas.size} component schemas`);
      
    } catch (error) {
      console.error('❌ Error generating schema:', error.message);
      process.exit(1);
    }
  }

  parseComponents() {
    if (!this.openapi.components?.schemas) return;

    console.log('🔍 Parsing component schemas...');
    
    for (const [name, schema] of Object.entries(this.openapi.components.schemas)) {
      this.schemas.set(name, this.convertSchemaToTypeScript(name, schema));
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
      
      this.interfaces.add(this.convertSchemaToTypeScript(typeName, schema));
    }
  }

  convertSchemaToTypeScript(name, schema, depth = 0) {
    const indent = '  '.repeat(depth);
    
    if (schema.$ref) {
      const refName = schema.$ref.split('/').pop();
      return refName;
    }

    if (schema.type === 'object' || schema.properties) {
      return this.generateInterface(name, schema, depth);
    }

    if (schema.type === 'array') {
      const itemType = schema.items 
        ? this.convertSchemaToTypeScript(`${name}Item`, schema.items, depth)
        : 'any';
      return `${itemType}[]`;
    }

    if (schema.enum) {
      return schema.enum.map(val => `'${val}'`).join(' | ');
    }

    if (schema.oneOf) {
      return schema.oneOf.map(s => this.convertSchemaToTypeScript(name, s, depth)).join(' | ');
    }

    if (schema.allOf) {
      return schema.allOf.map(s => this.convertSchemaToTypeScript(name, s, depth)).join(' & ');
    }

    return this.getTypeScriptType(schema.type, schema.format);
  }

  generateInterface(name, schema, depth = 0) {
    const indent = '  '.repeat(depth);
    const nextIndent = '  '.repeat(depth + 1);
    
    let interfaceStr = `export interface ${this.toPascalCase(name)} {\n`;
    
    if (schema.properties) {
      for (const [propName, propSchema] of Object.entries(schema.properties)) {
        const isRequired = schema.required?.includes(propName);
        const tsType = this.convertSchemaToTypeScript(propName, propSchema, depth + 1);
        const optional = isRequired ? '' : '?';
        const description = propSchema.description ? ` // ${propSchema.description}` : '';
        
        interfaceStr += `${nextIndent}${propName}${optional}: ${tsType};${description}\n`;
      }
    }
    
    interfaceStr += `${indent}}`;
    return interfaceStr;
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

    if (format === 'date-time') return 'Date';
    if (format === 'date') return 'Date';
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

    // Add component schemas
    if (this.schemas.size > 0) {
      output += '// Component Schemas\n';
      for (const [name, schema] of this.schemas) {
        output += schema + '\n\n';
      }
    }

    // Add operation response types
    if (this.interfaces.size > 0) {
      output += '// Operation Response Types\n';
      for (const interfaceDef of this.interfaces) {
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
`;
  }
}

// CLI Usage
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.length < 1) {
    console.log('Usage: node openapi-to-schema.js <openapi-file> [output-file]');
    console.log('Example: node openapi-to-schema.js TMDBM-openapi.json tmdb-schema.ts');
    process.exit(1);
  }

  const inputFile = args[0];
  const outputFile = args[1] || 'generated-schema.ts';
  
  const generator = new OpenAPIToSchema(inputFile, outputFile);
  generator.generate();
}

module.exports = OpenAPIToSchema;