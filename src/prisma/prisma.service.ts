import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    // Menyiapkan adapter PostgreSQL
    const connectionString = process.env.DATABASE_URL;
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);

    // Memasukkan adapter ke dalam instance PrismaClient
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('Database connected successfully!');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('Database disconnected!');
  }

  // Fungsi utilitas untuk menghapus semua data (hanya untuk development/testing)
  async cleanDatabase() {
    if (process.env.NODE_ENV === 'production') return;

    // Mendapatkan semua nama tabel dari instance Prisma
    const models = Reflect.ownKeys(this).filter(
      (key) =>
        typeof key === 'string' &&
        key[0] !== '_' &&
        key !== '$use' &&
        key !== '$on' &&
        key !== '$connect' &&
        key !== '$disconnect' &&
        key !== '$executeRaw' &&
        key !== '$executeRawUnsafe' &&
        key !== '$queryRaw' &&
        key !== '$queryRawUnsafe' &&
        key !== '$transaction',
    );

    // Menghapus data di setiap tabel secara paralel
    return Promise.all(
      models.map((modelKey) => this[modelKey as string].deleteMany()),
    );
  }
}
