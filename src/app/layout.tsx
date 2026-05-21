import type { Metadata } from 'next'
import { Noto_Sans_JP, Oswald } from 'next/font/google'
import './globals.css'

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-noto',
  display: 'swap',
})

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-oswald',
  display: 'swap',
})

export const metadata: Metadata = {
  title: { default: 'おやじの会 | 白山市立松任小学校', template: '%s | おやじの会' },
  description: '白山市立松任小学校のおやじの会。できる人が、できる時に参加する、活動的なお父さんたちの会です。',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} ${oswald.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  )
}
