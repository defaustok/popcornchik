import { NestFactory } from '@nestjs/core';
import { AppModule } from './src/app.module';
import { MultiLanguageTestService } from './src/imdb/multi-language-test.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  
  try {
    const testService = app.get(MultiLanguageTestService);
    
    console.log('🚀 Starting Multi-Language Test...');
    await testService.testMultiLanguageImplementation();
    
    console.log('\n🎯 Test completed successfully!');
  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await app.close();
  }
}

bootstrap();