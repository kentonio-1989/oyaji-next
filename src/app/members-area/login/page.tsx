'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { login, isAuthenticated } from '@/lib/auth'
import OyajiLogo from '@/components/OyajiLogo'
import Link from 'next/link'

export default function LoginPage() {
  const router   = useRouter()
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState(false)
  const [loading,  setLoading]  = useState(false)

  useEffect(() => {
    if (isAuthenticated()) router.replace('/members-area/dashboard')
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)
    const ok = await login(password)
    if (ok) {
      router.push('/members-area/dashboard')
    } else {
      setError(true)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-members-dark flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <OyajiLogo width={56} height={56} />
          </div>
          <h1 className="font-black text-white text-xl">おやじの会</h1>
          <p className="text-white/50 text-xs mt-1">会員専用エリア ログイン</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-lg p-8 shadow-2xl">
          <div className="flex items-center gap-2 bg-members/10 border border-members/20 rounded px-3 py-2 mb-6">
            <span className="text-xl">🔐</span>
            <p className="text-members text-xs font-bold">このエリアは会員専用です</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-black text-primary mb-2">パスワード</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="共通パスワードを入力"
                required
                autoFocus
                className={`w-full border-2 rounded-sm px-4 py-3 text-sm focus:outline-none transition-colors
                  ${error ? 'border-emergency bg-emergency-bg' : 'border-gray-200 focus:border-members'}`}
              />
              {error && (
                <p className="text-emergency text-xs mt-2 font-bold">パスワードが正しくありません。</p>
              )}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-members text-white font-black rounded-sm hover:bg-members-dark transition-colors disabled:opacity-50"
            >
              {loading ? '確認中…' : 'ログイン'}
            </button>
          </form>

          <p className="text-gray-400 text-xs text-center mt-6 leading-relaxed">
            パスワードをお忘れの方は<br />会長（山田）にご連絡ください。
          </p>
        </div>

        <div className="text-center mt-6">
          <Link href="/" className="text-white/40 hover:text-white/70 text-xs no-underline transition-colors">
            ← 公開ページへ戻る
          </Link>
        </div>
      </div>
    </div>
  )
}
