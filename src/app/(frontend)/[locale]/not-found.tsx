import Link from 'next/link'

import { LOGO_SRC } from '@/components/logo'

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 520 }}>
        <div style={{ marginBottom: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO_SRC}
            alt="Süreyya Alper"
            width={120}
            height={120}
            className="logo-round"
            style={{ width: 120, height: 120, borderWidth: 3, borderColor: '#C4A447' }}
          />
        </div>

        <h1 style={{ fontSize: 64, color: '#C4A447', marginBottom: 8 }}>404</h1>
        <h2 style={{ fontSize: 26, color: '#F5DEB3', marginBottom: 14 }}>Sayfa Bulunamadı</h2>
        <p style={{ color: '#E6D7C3', marginBottom: 32, lineHeight: 1.7 }}>
          Aradığınız sayfa mevcut değil veya taşınmış olabilir. Ana sayfaya dönerek sanatın
          güzelliklerini keşfetmeye devam edebilirsiniz.
        </p>

        <Link href="/" className="btn-primary">
          Ana Sayfaya Dön
        </Link>

        <div style={{ marginTop: 44 }}>
          <p style={{ fontSize: 14.5, color: '#C4A447', fontStyle: 'italic', margin: 0 }}>
            &ldquo;Sanat, hayatın güzelliklerini keşfetme yolculuğudur.&rdquo;
          </p>
          <p style={{ fontSize: 12.5, color: '#E6D7C3', marginTop: 4 }}>— Süreyya Alper</p>
        </div>
      </div>
    </div>
  )
}
