import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Menjadikan modul ini tersedia di seluruh aplikasi
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Mengekspor service agar bisa disuntikkan ke modul lain
})
export class PrismaModule {}
