import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('tr', 'en', 'ar');
  CREATE TYPE "public"."enum_hayati_bolumler_baglantilar_sayfa" AS ENUM('eserler', 'iletisim');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "teknikler" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"sira" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "teknikler_locales" (
  	"ad" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "eser_turleri" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "eser_turleri_locales" (
  	"ad" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "eserler" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"gorsel_id" integer,
  	"oran" numeric,
  	"tur_id" integer,
  	"yil" varchar,
  	"olcu" varchar,
  	"sira" numeric DEFAULT 0,
  	"anasayfada_goster" boolean DEFAULT false,
  	"anasayfa_sira" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "eserler_locales" (
  	"baslik" varchar NOT NULL,
  	"aciklama" varchar,
  	"malzeme" varchar,
  	"hattat" varchar,
  	"koleksiyon" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "eserler_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"teknikler_id" integer
  );
  
  CREATE TABLE "dersler" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"saat" varchar,
  	"afis_id" integer,
  	"bitis" timestamp(3) with time zone NOT NULL,
  	"sira" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "dersler_locales" (
  	"kurum" varchar NOT NULL,
  	"baslik" varchar NOT NULL,
  	"alt_baslik" varchar,
  	"aciklama" varchar,
  	"gun" varchar NOT NULL,
  	"yer" varchar,
  	"kontenjan" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "hocalar" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"sira" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "hocalar_locales" (
  	"ad" varchar NOT NULL,
  	"alan" varchar NOT NULL,
  	"aciklama" varchar NOT NULL,
  	"sayfa_aciklama" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"teknikler_id" integer,
  	"eser_turleri_id" integer,
  	"eserler_id" integer,
  	"dersler_id" integer,
  	"hocalar_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_ayarlari" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eposta" varchar,
  	"telefon" varchar,
  	"instagram" varchar,
  	"facebook" varchar,
  	"youtube" varchar,
  	"form_hedef_eposta" varchar,
  	"ga_olcum_kimligi" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_ayarlari_locales" (
  	"adres" varchar,
  	"cerez_metin" varchar,
  	"cerez_kabul" varchar,
  	"cerez_reddet" varchar,
  	"cerez_aydinlatma" varchar,
  	"cerez_tercihler" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "ui_metinleri" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ui_metinleri_locales" (
  	"nav_ana_sayfa" varchar,
  	"nav_hayati" varchar,
  	"nav_eserler" varchar,
  	"nav_iletisim" varchar,
  	"tumu" varchar,
  	"tum_eserler_ok" varchar,
  	"olcu" varchar,
  	"malzeme" varchar,
  	"hattat" varchar,
  	"koleksiyon" varchar,
  	"eser_tarih" varchar,
  	"gorunum_duvar" varchar,
  	"gorunum_sirali" varchar,
  	"gorunum_muze" varchar,
  	"gorunum_etiket" varchar,
  	"bos_secim" varchar,
  	"logo_alt" varchar,
  	"menu" varchar,
  	"menu_ac" varchar,
  	"menu_kapat" varchar,
  	"dil_sec" varchar,
  	"kapat" varchar,
  	"eser_ipucu" varchar,
  	"uzaklastir" varchar,
  	"yakinlastir" varchar,
  	"sigdir" varchar,
  	"eser_sor" varchar,
  	"onceki" varchar,
  	"sonraki" varchar,
  	"eserler_baslik" varchar,
  	"eserler_aciklama" varchar,
  	"dersler_eyebrow" varchar,
  	"dersler_baslik" varchar,
  	"dersler_aciklama" varchar,
  	"kontenjan" varchar,
  	"afisi_buyut" varchar,
  	"bilgi_almak_icin" varchar,
  	"hayati_bu_sayfada" varchar,
  	"hayati_portre_alt" varchar,
  	"anasayfa_hayati_eyebrow" varchar,
  	"anasayfa_hayati_baslik" varchar,
  	"devamini_oku" varchar,
  	"footer_alt_baslik" varchar,
  	"footer_telif" varchar,
  	"footer_not" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "anasayfa" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "anasayfa_locales" (
  	"hero_eyebrow" varchar,
  	"hero_baslik" varchar,
  	"hero_aciklama" varchar,
  	"hero_birincil_buton" varchar,
  	"hero_ikincil_buton" varchar,
  	"eserler_eyebrow" varchar,
  	"eserler_baslik" varchar,
  	"eserler_aciklama" varchar,
  	"meta_aciklama" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "hayati_kunye" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"etiket" varchar NOT NULL,
  	"deger" varchar NOT NULL
  );
  
  CREATE TABLE "hayati_bolumler_baglantilar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"etiket" varchar NOT NULL,
  	"sayfa" "enum_hayati_bolumler_baglantilar_sayfa" NOT NULL
  );
  
  CREATE TABLE "hayati_bolumler" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"baslik" varchar NOT NULL,
  	"govde" jsonb NOT NULL
  );
  
  CREATE TABLE "hayati" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"portre_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "hayati_locales" (
  	"giris_cumlesi" varchar NOT NULL,
  	"kapanis" varchar,
  	"anasayfa_ozet" jsonb NOT NULL,
  	"anasayfa_soz" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "iletisim_maddeler" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"baslik" varchar NOT NULL,
  	"metin" varchar NOT NULL
  );
  
  CREATE TABLE "iletisim_konular" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"ad" varchar NOT NULL,
  	"anahtar" varchar
  );
  
  CREATE TABLE "iletisim" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "iletisim_locales" (
  	"aciklama" varchar NOT NULL,
  	"metinler_iletisim_ne_icin" varchar,
  	"metinler_iletisim_not" varchar,
  	"metinler_iletisim_eposta" varchar,
  	"metinler_iletisim_telefon" varchar,
  	"metinler_form_baslik" varchar,
  	"metinler_form_aciklama" varchar,
  	"metinler_form_ad" varchar,
  	"metinler_form_eposta" varchar,
  	"metinler_form_konu" varchar,
  	"metinler_form_konu_sec" varchar,
  	"metinler_form_telefon" varchar,
  	"metinler_form_istege_bagli" varchar,
  	"metinler_form_mesaj" varchar,
  	"metinler_form_ad_hata" varchar,
  	"metinler_form_eposta_hata" varchar,
  	"metinler_form_konu_hata" varchar,
  	"metinler_form_mesaj_hata" varchar,
  	"metinler_form_onay_hata" varchar,
  	"metinler_form_sayac" varchar,
  	"metinler_form_onay" varchar,
  	"metinler_form_aydinlatma" varchar,
  	"metinler_form_gonder" varchar,
  	"metinler_form_gonderiliyor" varchar,
  	"metinler_form_basari_baslik" varchar,
  	"metinler_form_basari_metin" varchar,
  	"metinler_form_yeni_mesaj" varchar,
  	"metinler_form_hata" varchar,
  	"metinler_form_kullanilamaz" varchar,
  	"metinler_eser_hakkinda" varchar,
  	"metinler_aydinlatma_baslik" varchar,
  	"metinler_iletisime_don" varchar,
  	"aydinlatma_metni" jsonb NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "teknikler_locales" ADD CONSTRAINT "teknikler_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."teknikler"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eser_turleri_locales" ADD CONSTRAINT "eser_turleri_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."eser_turleri"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eserler" ADD CONSTRAINT "eserler_gorsel_id_media_id_fk" FOREIGN KEY ("gorsel_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "eserler" ADD CONSTRAINT "eserler_tur_id_eser_turleri_id_fk" FOREIGN KEY ("tur_id") REFERENCES "public"."eser_turleri"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "eserler_locales" ADD CONSTRAINT "eserler_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."eserler"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eserler_rels" ADD CONSTRAINT "eserler_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."eserler"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eserler_rels" ADD CONSTRAINT "eserler_rels_teknikler_fk" FOREIGN KEY ("teknikler_id") REFERENCES "public"."teknikler"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "dersler" ADD CONSTRAINT "dersler_afis_id_media_id_fk" FOREIGN KEY ("afis_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "dersler_locales" ADD CONSTRAINT "dersler_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."dersler"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hocalar_locales" ADD CONSTRAINT "hocalar_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hocalar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_teknikler_fk" FOREIGN KEY ("teknikler_id") REFERENCES "public"."teknikler"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_eser_turleri_fk" FOREIGN KEY ("eser_turleri_id") REFERENCES "public"."eser_turleri"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_eserler_fk" FOREIGN KEY ("eserler_id") REFERENCES "public"."eserler"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_dersler_fk" FOREIGN KEY ("dersler_id") REFERENCES "public"."dersler"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_hocalar_fk" FOREIGN KEY ("hocalar_id") REFERENCES "public"."hocalar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_ayarlari_locales" ADD CONSTRAINT "site_ayarlari_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_ayarlari"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_metinleri_locales" ADD CONSTRAINT "ui_metinleri_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_metinleri"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "anasayfa_locales" ADD CONSTRAINT "anasayfa_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."anasayfa"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hayati_kunye" ADD CONSTRAINT "hayati_kunye_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hayati"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hayati_bolumler_baglantilar" ADD CONSTRAINT "hayati_bolumler_baglantilar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hayati_bolumler"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hayati_bolumler" ADD CONSTRAINT "hayati_bolumler_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hayati"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hayati" ADD CONSTRAINT "hayati_portre_id_media_id_fk" FOREIGN KEY ("portre_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "hayati_locales" ADD CONSTRAINT "hayati_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hayati"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "iletisim_maddeler" ADD CONSTRAINT "iletisim_maddeler_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."iletisim"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "iletisim_konular" ADD CONSTRAINT "iletisim_konular_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."iletisim"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "iletisim_locales" ADD CONSTRAINT "iletisim_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."iletisim"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "teknikler_updated_at_idx" ON "teknikler" USING btree ("updated_at");
  CREATE INDEX "teknikler_created_at_idx" ON "teknikler" USING btree ("created_at");
  CREATE UNIQUE INDEX "teknikler_locales_locale_parent_id_unique" ON "teknikler_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "teknikler_locales_parent_id_idx" ON "teknikler_locales" USING btree ("_parent_id");
  CREATE INDEX "eser_turleri_updated_at_idx" ON "eser_turleri" USING btree ("updated_at");
  CREATE INDEX "eser_turleri_created_at_idx" ON "eser_turleri" USING btree ("created_at");
  CREATE UNIQUE INDEX "eser_turleri_locales_locale_parent_id_unique" ON "eser_turleri_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "eser_turleri_locales_parent_id_idx" ON "eser_turleri_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "eserler_slug_idx" ON "eserler" USING btree ("slug");
  CREATE INDEX "eserler_gorsel_idx" ON "eserler" USING btree ("gorsel_id");
  CREATE INDEX "eserler_tur_idx" ON "eserler" USING btree ("tur_id");
  CREATE INDEX "eserler_updated_at_idx" ON "eserler" USING btree ("updated_at");
  CREATE INDEX "eserler_created_at_idx" ON "eserler" USING btree ("created_at");
  CREATE UNIQUE INDEX "eserler_locales_locale_parent_id_unique" ON "eserler_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "eserler_locales_parent_id_idx" ON "eserler_locales" USING btree ("_parent_id");
  CREATE INDEX "eserler_rels_order_idx" ON "eserler_rels" USING btree ("order");
  CREATE INDEX "eserler_rels_parent_idx" ON "eserler_rels" USING btree ("parent_id");
  CREATE INDEX "eserler_rels_path_idx" ON "eserler_rels" USING btree ("path");
  CREATE INDEX "eserler_rels_teknikler_id_idx" ON "eserler_rels" USING btree ("teknikler_id");
  CREATE INDEX "dersler_afis_idx" ON "dersler" USING btree ("afis_id");
  CREATE INDEX "dersler_updated_at_idx" ON "dersler" USING btree ("updated_at");
  CREATE INDEX "dersler_created_at_idx" ON "dersler" USING btree ("created_at");
  CREATE UNIQUE INDEX "dersler_locales_locale_parent_id_unique" ON "dersler_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "dersler_locales_parent_id_idx" ON "dersler_locales" USING btree ("_parent_id");
  CREATE INDEX "hocalar_updated_at_idx" ON "hocalar" USING btree ("updated_at");
  CREATE INDEX "hocalar_created_at_idx" ON "hocalar" USING btree ("created_at");
  CREATE UNIQUE INDEX "hocalar_locales_locale_parent_id_unique" ON "hocalar_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "hocalar_locales_parent_id_idx" ON "hocalar_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_teknikler_id_idx" ON "payload_locked_documents_rels" USING btree ("teknikler_id");
  CREATE INDEX "payload_locked_documents_rels_eser_turleri_id_idx" ON "payload_locked_documents_rels" USING btree ("eser_turleri_id");
  CREATE INDEX "payload_locked_documents_rels_eserler_id_idx" ON "payload_locked_documents_rels" USING btree ("eserler_id");
  CREATE INDEX "payload_locked_documents_rels_dersler_id_idx" ON "payload_locked_documents_rels" USING btree ("dersler_id");
  CREATE INDEX "payload_locked_documents_rels_hocalar_id_idx" ON "payload_locked_documents_rels" USING btree ("hocalar_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE UNIQUE INDEX "site_ayarlari_locales_locale_parent_id_unique" ON "site_ayarlari_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_ayarlari_locales_parent_id_idx" ON "site_ayarlari_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "ui_metinleri_locales_locale_parent_id_unique" ON "ui_metinleri_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "ui_metinleri_locales_parent_id_idx" ON "ui_metinleri_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "anasayfa_locales_locale_parent_id_unique" ON "anasayfa_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "anasayfa_locales_parent_id_idx" ON "anasayfa_locales" USING btree ("_parent_id");
  CREATE INDEX "hayati_kunye_order_idx" ON "hayati_kunye" USING btree ("_order");
  CREATE INDEX "hayati_kunye_parent_id_idx" ON "hayati_kunye" USING btree ("_parent_id");
  CREATE INDEX "hayati_kunye_locale_idx" ON "hayati_kunye" USING btree ("_locale");
  CREATE INDEX "hayati_bolumler_baglantilar_order_idx" ON "hayati_bolumler_baglantilar" USING btree ("_order");
  CREATE INDEX "hayati_bolumler_baglantilar_parent_id_idx" ON "hayati_bolumler_baglantilar" USING btree ("_parent_id");
  CREATE INDEX "hayati_bolumler_baglantilar_locale_idx" ON "hayati_bolumler_baglantilar" USING btree ("_locale");
  CREATE INDEX "hayati_bolumler_order_idx" ON "hayati_bolumler" USING btree ("_order");
  CREATE INDEX "hayati_bolumler_parent_id_idx" ON "hayati_bolumler" USING btree ("_parent_id");
  CREATE INDEX "hayati_bolumler_locale_idx" ON "hayati_bolumler" USING btree ("_locale");
  CREATE INDEX "hayati_portre_idx" ON "hayati" USING btree ("portre_id");
  CREATE UNIQUE INDEX "hayati_locales_locale_parent_id_unique" ON "hayati_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "hayati_locales_parent_id_idx" ON "hayati_locales" USING btree ("_parent_id");
  CREATE INDEX "iletisim_maddeler_order_idx" ON "iletisim_maddeler" USING btree ("_order");
  CREATE INDEX "iletisim_maddeler_parent_id_idx" ON "iletisim_maddeler" USING btree ("_parent_id");
  CREATE INDEX "iletisim_maddeler_locale_idx" ON "iletisim_maddeler" USING btree ("_locale");
  CREATE INDEX "iletisim_konular_order_idx" ON "iletisim_konular" USING btree ("_order");
  CREATE INDEX "iletisim_konular_parent_id_idx" ON "iletisim_konular" USING btree ("_parent_id");
  CREATE INDEX "iletisim_konular_locale_idx" ON "iletisim_konular" USING btree ("_locale");
  CREATE UNIQUE INDEX "iletisim_locales_locale_parent_id_unique" ON "iletisim_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "iletisim_locales_parent_id_idx" ON "iletisim_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "teknikler" CASCADE;
  DROP TABLE "teknikler_locales" CASCADE;
  DROP TABLE "eser_turleri" CASCADE;
  DROP TABLE "eser_turleri_locales" CASCADE;
  DROP TABLE "eserler" CASCADE;
  DROP TABLE "eserler_locales" CASCADE;
  DROP TABLE "eserler_rels" CASCADE;
  DROP TABLE "dersler" CASCADE;
  DROP TABLE "dersler_locales" CASCADE;
  DROP TABLE "hocalar" CASCADE;
  DROP TABLE "hocalar_locales" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_ayarlari" CASCADE;
  DROP TABLE "site_ayarlari_locales" CASCADE;
  DROP TABLE "ui_metinleri" CASCADE;
  DROP TABLE "ui_metinleri_locales" CASCADE;
  DROP TABLE "anasayfa" CASCADE;
  DROP TABLE "anasayfa_locales" CASCADE;
  DROP TABLE "hayati_kunye" CASCADE;
  DROP TABLE "hayati_bolumler_baglantilar" CASCADE;
  DROP TABLE "hayati_bolumler" CASCADE;
  DROP TABLE "hayati" CASCADE;
  DROP TABLE "hayati_locales" CASCADE;
  DROP TABLE "iletisim_maddeler" CASCADE;
  DROP TABLE "iletisim_konular" CASCADE;
  DROP TABLE "iletisim" CASCADE;
  DROP TABLE "iletisim_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_hayati_bolumler_baglantilar_sayfa";`)
}
