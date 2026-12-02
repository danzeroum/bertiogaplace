import { Module } from '@nestjs/common';
import { PaymentProvider } from './payment.adapter';

// Implementacoes concretas (QI Tech/Celcoin/etc.) ficam em ./infra/*.adapter.ts
// e sao substituidas por mock/testprovider nos testes (padrao dependency inversion).
@Module({
  providers: [], // Provider Token PAYMENT_PROVIDER registrado por factory no bootstrap
  exports: [],
})
export class PaymentsModule {}
