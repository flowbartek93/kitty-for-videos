import { Module } from '@nestjs/common';
import { SupabaseModule } from '@twoj-scope/backend/supabase'; // <-- użyj aliasu ścieżki z tsconfig.base.json
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';

@Module({
  imports: [SupabaseModule],
  controllers: [PaymentsController],
  providers: [PaymentsService],
})
export class PaymentsModule {}
