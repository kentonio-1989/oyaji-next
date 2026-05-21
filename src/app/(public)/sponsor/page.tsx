import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: '協賛・協力募集' }

const SUPPORT_TYPES = [
  { icon: '🍖', title: '食材・物資提供', examples: '焼き芋用サツマイモ・BBQ食材・飲料水・消耗品など', note: '量・種類はご相談ください。' },
  { icon: '🔧', title: '技術・人的協力', examples: '設備・工具の貸し出し・専門スキルの提供など', note: '当日ボランティアも大歓迎です。' },
  { icon: '💰', title: '資金協賛',       examples: 'イベント運営資金・備品購入費の一部ご協力', note: '金額の大小に関わらず感謝します。' },
]

const BENEFITS = [
  { level: 'スタンダード', icon: '🌟', desc: 'ウェブサイトへのお名前・ロゴ掲載', detail: '本サイトの協力者一覧に掲載します。' },
  { level: 'プレミアム',   icon: '⭐', desc: '活動報告書・ウェブ両方に掲載',    detail: '年度末に作成する活動報告書にもお名前を掲載します。' },
  { level: 'スペシャル',   icon: '🏆', desc: '感謝状の贈呈',                   detail: '年度末の総会でご報告・感謝状を贈呈します。' },
]

export default function SponsorPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">SUPPORT US</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">協賛・協力募集</h1>
          <p className="text-white/70">地域のお父さんたちの活動を応援してください。</p>
        </div>
      </div>

      <section className="py-20 max-w-5xl mx-auto px-4">
        <h2 className="section-title text-center">ご支援の種類</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {SUPPORT_TYPES.map((s, i) => (
            <div key={i} className="card p-6 text-center border-t-4 border-accent">
              <div className="text-5xl mb-4">{s.icon}</div>
              <h3 className="font-black text-primary mb-2">{s.title}</h3>
              <p className="text-gray-600 text-sm mb-3 leading-relaxed">{s.examples}</p>
              <p className="text-gray-400 text-xs">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title text-center">ご支援いただいた方への特典</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {BENEFITS.map((b, i) => (
              <div key={i} className="card p-6">
                <div className="text-3xl mb-3">{b.icon}</div>
                <div className="badge badge-navy mb-2 text-xs">{b.level}</div>
                <h3 className="font-black text-primary mb-2 text-sm">{b.desc}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{b.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-black text-2xl text-primary mb-4">まずはお気軽にご相談を</h2>
          <p className="text-gray-500 mb-8 text-sm leading-relaxed">「どんな支援ができるかわからない」という方もお気軽にご連絡ください。</p>
          <Link href="/contact" className="btn-primary px-10 py-4">お問合せフォーム →</Link>
        </div>
      </section>
    </div>
  )
}
