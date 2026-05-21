'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { logout } from '@/lib/auth'
import { useRouter } from 'next/navigation'

const NAV_ITEMS = [
  { href: '/members-area/dashboard',         icon: '🏠', label: 'ダッシュボード' },
  { href: '/members-area/archive',           icon: '📦', label: '過去データ保管' },
  { href: '/members-area/documents',         icon: '📄', label: '会議資料' },
  { href: '/members-area/photos',            icon: '📷', label: '写真データ' },
  { href: '/members-area/contacts',          icon: '👥', label: '連絡網' },
  { href: '/members-area/roles',             icon: '📋', label: '役割分担表' },
  { href: '/members-area/manual',            icon: '📖', label: '運営マニュアル' },
  { href: '/members-area/accounting',        icon: '💴', label: '会計・備品' },
  { href: '/members-area/external-contacts', icon: '📞', label: '関係各所連絡先' },
]

export default function MembersSidebar() {
  const pathname = usePathname()
  const router   = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/members-area/login')
  }

  return (
    <aside className="w-56 flex-shrink-0 hidden md:block">
      <nav className="sticky top-20 bg-white border border-gray-200 rounded-md overflow-hidden">
        <div className="bg-members text-white text-xs font-black px-4 py-2 tracking-wider">メニュー</div>
        {NAV_ITEMS.map(({ href, icon, label }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm no-underline transition-colors border-b border-gray-100 last:border-0
              ${pathname === href
                ? 'bg-members-light text-members font-black border-l-4 border-members'
                : 'text-gray-700 hover:bg-gray-50'}`}
          >
            <span>{icon}</span>
            <span>{label}</span>
          </Link>
        ))}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors border-t border-gray-200"
        >
          🔓 ログアウト
        </button>
      </nav>
    </aside>
  )
}
