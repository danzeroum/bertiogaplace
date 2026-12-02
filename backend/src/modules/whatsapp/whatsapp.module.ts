import { Module } from '@nestjs/common';
import { MetaCloudMessagingAdapter } from './whatsapp.provider';

@Module({
  providers: [MetaCloudMessagingAdapter],
  exports: [MetaCloudMessagingAdapter],
})
export class WhatsappModule {}
