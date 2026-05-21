'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import OyajiLogo from './OyajiLogo'

const NAV_LINKS = [
  { href: '/',            label: 'HOME' },
  { href: '/about',       label: 'おやじの会とは' },
  { href: '/activities',  label: '活動紹介' },
  { href: '/events',      label: 'イベント' },
  { href: '/gallery',     label: '活動報告' },
  { href: '/join',        label: '参加する' },
  { href: '/contact',     label: 'お問合せ' },
]

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled]  = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-primary transition-shadow duration-300 ${scrolled ? 'shadow-lg' : ''}`}>
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <OyajiLogo width={40} height={40} />
          <div className="leading-none">
            <div className="font-black text-white text-base tracking-wide">おやじの会</div>
            <div className="text-xs text-white/60">白山市立松任小学校</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`px-3 py-1.5 text-xs font-black tracking-wide transition-colors no-underline rounded-sm
                ${pathname === href ? 'text-accent2 border-b-2 border-accent2' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
            >
              {label}
            </Link>
          ))}
          <Link href="/members-area/login" className="ml-3 btn bg-accent border-accent text-white text-xs px-4 py-1.5 rounded-sm font-black hover:bg-orange-600 no-underline">
            会員ログイン
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="メニュー"
        >
          <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-primary z-40 overflow-y-auto">
          <nav className="flex flex-col p-6 gap-2">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`py-3 px-4 font-black text-lg border-b border-white/10 no-underline
                  ${pathname === href ? 'text-accent2' : 'text-white'}`}
              >
                {label}
              </Link>
            ))}
            <Link href="/members-area/login" className="mt-4 btn-primary text-center">
              🔐 会員専用ログイン
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
