import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OrdersModule } from './modules/orders/orders.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { WhatsappModule } from './modules/whatsapp/whatsapp.module';
import { OnboardingModule } from './modules/onboarding/onboarding.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // Catalogo, entregas e relatorios sao modulos irmãos; aqui ficam os
    // que exigem integracoes externas neste esqueleto inicial.
    OrdersModule,
    PaymentsModule,
    WhatsappModule,
    OnboardingModule,
  ],
})
export class AppModule {}

// Regra de fronteira (Clean Architecture / DDD): modulos comunicam por
// servicos explicitamente injetados ou por eventos internos futuros
// (fila BullMQ). Import circular e proibido e sera barrado em revisao.
