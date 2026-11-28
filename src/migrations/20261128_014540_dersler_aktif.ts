import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "dersler" ALTER COLUMN "bitis" DROP NOT NULL;
  ALTER TABLE "dersler" ADD COLUMN "aktif" boolean DEFAULT true;
  ALTER TABLE "anasayfa" ADD COLUMN "dersleri_goster" boolean DEFAULT true;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "dersler" ALTER COLUMN "bitis" SET NOT NULL;
  ALTER TABLE "dersler" DROP COLUMN "aktif";
  ALTER TABLE "anasayfa" DROP COLUMN "dersleri_goster";`)
}
