import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SupabaseModule } from 'backend-supabase';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SpecialOperationsModule } from 'special-operations';
import Joi from 'joi';

@Module({
  imports: [
    ConfigModule.forRoot({
      //praca z .env
      envFilePath: '.env',
      isGlobal: true,
      validationSchema: Joi.object({
        SUPABASE_URL: Joi.string().uri().required(),
        SUPABASE_KEY: Joi.string().required(),
        SUPABASE_SERVICE_ROLE_KEY: Joi.string().required(),
        STRIPE_SECRET_KEY: Joi.string()
          .pattern(/^sk_(test|live)_/)
          .required(),
        STRIPE_WEBHOOK_SECRET: Joi.string()
          .pattern(/^whsec_/)
          .required(),
      }),
    }),
    SupabaseModule.forRootAsync({
      useFactory: (config: ConfigService) => {
        return {
          serviceRoleKey: config.getOrThrow('SUPABASE_SERVICE_ROLE_KEY'),
          url: config.getOrThrow('SUPABASE_URL'),
          anonKey: config.getOrThrow('SUPABASE_KEY'),
        };
      },
      inject: [ConfigService],
    }),
    SpecialOperationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
  exports: [],
})
export class AppModule {}
