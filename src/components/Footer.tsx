import Link from 'next/link'
import OyajiLogo from './OyajiLogo'

const FOOTER_LINKS = [
  { href: '/about',       label: 'おやじの会とは' },
  { href: '/activities',  label: '活動紹介' },
  { href: '/events',      label: 'イベント情報' },
  { href: '/gallery',     label: '活動報告' },
  { href: '/members',     label: 'メンバー紹介' },
  { href: '/join',        label: '参加・入会' },
  { href: '/contact',     label: 'お問合せ' },
  { href: '/faq',         label: 'よくある質問' },
  { href: '/sponsor',     label: '協賛・協力' },
  { href: '/privacy',     label: '個人情報' },
  { href: '/links',       label: '関連リンク' },
  { href: '/emergency',   label: '緊急連絡' },
]

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-10 mb-10">
          <div className="flex-shrink-0">
            <div className="flex items-center gap-3 mb-4">
              <OyajiLogo width={44} height={44} />
              <div>
                <div className="font-black text-lg">おやじの会</div>
                <div className="text-white/60 text-xs">白山市立松任小学校</div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              できる人が、できる時に。<br />
              子どもたちの笑顔のために活動する<br />
              お父さんたちの会です。
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 flex-1">
            {FOOTER_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className="text-white/70 hover:text-accent2 text-sm no-underline transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/40 text-xs">© 2025 おやじの会 白山市立松任小学校. All rights reserved.</p>
          <Link href="/members-area/login" className="text-xs text-white/40 hover:text-white/70 no-underline transition-colors">
            🔐 会員専用ログイン
          </Link>
        </div>
      </div>
    </footer>
  )
}
