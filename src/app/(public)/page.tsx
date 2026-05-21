import type { Metadata } from 'next'
import Link from 'next/link'
import EmergencyBanner from '@/components/EmergencyBanner'

export const metadata: Metadata = { title: 'おやじの会 | 白山市立松任小学校' }

const NEWS = [
  { date: '2025.07.25', label: '新着', text: '川遊び＆BBQ 参加申込受付中！8月9日開催予定' },
  { date: '2025.07.10', label: '報告', text: '7月定例ミーティング議事録を会員エリアに掲載しました' },
  { date: '2025.07.01', label: '報告', text: '除草作業ありがとうございました！参加者15名' },
]

const FEATURES = [
  { icon: '🏕️', title: '校庭キャンプ・川遊び', desc: '校庭に泊まるキャンプや川遊びなど、子どもたちの記憶に残る体験を一緒に作ります。'},
  { icon: '🍻', title: '親睦会',               desc: 'お父さん同士のつながりを深める会。ざっくばらんに語り合いましょう。'},
  { icon: '⚡', title: '大人が本気で遊ぶ会',   desc: '子どものためだけじゃない。大人も全力で楽しむ、それがおやじの会の真骨頂です。'},
]

const EVENTS = [
  { date: '7月11日', title: '川遊び',    badge: '申込受付中', badgeColor: 'bg-accent',  desc: '日程確定！詳細はイベントページをご確認ください。' },
  { date: '9月（未定）', title: '校庭キャンプ', badge: '計画中', badgeColor: 'bg-secondary', desc: '学校の校庭でキャンプ！日程・詳細は決まり次第お知らせします。' },
  { date: '10月（未定）', title: '餅つき', badge: '計画中', badgeColor: 'bg-primary', desc: 'みんなで餅つき。日程・詳細は決まり次第お知らせします。' },
]

export default function HomePage() {
  return (
    <>
      <EmergencyBanner />

      {/* Hero */}
      <section className="hero-clip text-white pt-16 pb-24 min-h-[88vh] flex items-center relative overflow-hidden">
        {/* Background photo */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero/night_fire.jpg')" }} />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-primary/70" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="inline-block bg-accent text-white text-xs font-black px-3 py-1 mb-6 tracking-wider uppercase">
            白山市立松任小学校 おやじの会
          </div>
          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl uppercase leading-none mb-6">
            できる人が、<br />
            <span className="text-accent">できる時に。</span>
          </h1>
          <p className="text-white/80 text-lg max-w-xl mb-10 leading-relaxed">
            毎回参加できなくても大丈夫。<br />
            子どもたちの笑顔のために、一緒に動ける仲間を募集中！
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/join" className="btn-primary text-base px-8 py-4">
              参加してみる →
            </Link>
            <Link href="/events" className="btn-white text-base px-8 py-4">
              イベント情報
            </Link>
          </div>
        </div>
      </section>

      {/* News bar */}
      <section className="bg-accent2 py-0">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-stretch">
            <div className="bg-primary text-white font-black text-sm px-5 py-3 flex items-center flex-shrink-0 tracking-wider">
              お知らせ
            </div>
            <div className="flex-1 overflow-hidden">
              {NEWS.map((n, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-2.5 border-b border-black/10 last:border-0 bg-accent2">
                  <span className="text-xs text-primary/60 flex-shrink-0">{n.date}</span>
                  <span className="badge badge-navy text-xs flex-shrink-0">{n.label}</span>
                  <span className="text-primary text-sm font-bold truncate">{n.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <h2 className="section-title text-center">主な活動</h2>
        <p className="section-subtitle text-center">年間を通じてさまざまなイベントを開催しています</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div key={i} className="card p-8 text-center">
              <div className="text-5xl mb-4">{f.icon}</div>
              <h3 className="font-black text-xl text-primary mb-3">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '15', unit: '名', label: 'アクティブメンバー' },
              { num: '8',  unit: '回', label: '年間イベント数' },
              { num: '3',  unit: '年', label: '活動継続年数' },
              { num: '150',unit: '名', label: '延べ参加者数' },
            ].map((s, i) => (
              <div key={i}>
                <div className="font-display font-black text-4xl text-accent2">{s.num}<span className="text-xl">{s.unit}</span></div>
                <div className="text-white/60 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <h2 className="section-title">今後のイベント</h2>
        <p className="section-subtitle">2025年度 予定イベント</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {EVENTS.map((ev, i) => (
            <div key={i} className="card p-6 border-t-4 border-accent">
              <div className={`badge ${ev.badgeColor} text-white text-xs mb-3`}>{ev.badge}</div>
              <div className="font-display font-black text-3xl text-primary mb-1">{ev.date}</div>
              <h3 className="font-black text-lg text-primary mb-2">{ev.title}</h3>
              <p className="text-gray-500 text-sm">{ev.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link href="/events" className="btn-outline">イベント一覧を見る →</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent text-white py-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-display font-black text-4xl uppercase mb-4">まずはイベントから参加しませんか？</h2>
          <p className="text-white/80 mb-8 leading-relaxed">入会しなくてもOK。気軽に顔を出すだけでも大歓迎です。</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/join" className="btn bg-white border-white text-accent hover:bg-gray-100 text-base px-8 py-4">
              参加方法を見る →
            </Link>
            <Link href="/events" className="btn border-white text-white hover:bg-white/10 text-base px-8 py-4">
              イベント情報
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
