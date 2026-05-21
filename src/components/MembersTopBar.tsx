'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { logout } from '@/lib/auth'
import OyajiLogo from './OyajiLogo'

export default function MembersTopBar() {
  const router = useRouter()
  const handleLogout = () => {
    logout()
    router.push('/members-area/login')
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-members shadow-md">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <OyajiLogo width={36} height={36} />
          <div className="leading-none">
            <div className="font-black text-white text-sm">おやじの会</div>
            <div className="text-white/60 text-xs">🔐 会員専用エリア</div>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xs text-white/60 hover:text-white no-underline transition-colors">
            ← 公開ページへ
          </Link>
          <button
            onClick={handleLogout}
            className="text-xs px-3 py-1.5 border border-white/30 text-white/80 hover:bg-white/10 rounded-sm transition-colors"
          >
            ログアウト
          </button>
        </div>
      </div>
    </header>
  )
}
