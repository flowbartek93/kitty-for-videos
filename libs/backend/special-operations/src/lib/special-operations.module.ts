import { Module } from '@nestjs/common';
import { CurrenciesModule } from './currencies/currencies.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  controllers: [],
  providers: [],
  imports: [CurrenciesModule, PaymentsModule],
  exports: [CurrenciesModule, PaymentsModule],
})
export class SpecialOperationsModule {}
