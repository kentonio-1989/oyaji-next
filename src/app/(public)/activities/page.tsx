import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: '活動紹介' }

const PILLARS = [
  { icon: '🏕️', color: 'border-accent',    title: '校庭キャンプ・川遊び', desc: '校庭でのキャンプや川遊びなど、子どもたちの記憶に残る非日常体験を一緒に作ります。' },
  { icon: '🍻', color: 'border-secondary', title: '親睦会',               desc: 'お父さん同士のつながりを深める場。仕事・学年を超えて気軽に語り合えます。' },
  { icon: '⚡', color: 'border-primary',   title: '大人が本気で遊ぶ会',   desc: '子どものためだけじゃない。大人も全力で楽しむ。それがおやじの会の真骨頂です。' },
]

const TIMELINE = [
  { month: '4月', event: '総会・新年度キックオフ',   note: '役員改選・年間計画策定' },
  { month: '5月', event: '運動会サポート',           note: 'テント設営・競技補助' },
  { month: '6月', event: '定例ミーティング',         note: '川遊び準備・役割確認' },
  { month: '7月', event: '除草作業',                note: '校庭・周辺の草刈り' },
  { month: '8月', event: '川遊び＆BBQ',              note: '松任海浜公園' },
  { month: '9月', event: '定例ミーティング',         note: '秋イベント準備' },
  { month: '10月', event: '焼き芋イベント',          note: '○○農園さんの芋使用' },
  { month: '11月', event: 'スポーツ交流会',          note: '親子バドミントン・ドッジボール等' },
  { month: '12月', event: '雪かき奉仕（随時）',      note: '積雪時に登校路整備' },
  { month: '1-2月', event: '雪かき奉仕（随時）',    note: '随時実施' },
  { month: '3月', event: '年度末・決算報告',         note: '活動報告・会計報告' },
]

export default function ActivitiesPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">ACTIVITIES</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">活動紹介</h1>
          <p className="text-white/70">年間を通じてさまざまな活動を行っています。</p>
        </div>
      </div>

      {/* Pillars */}
      <section className="py-20 max-w-5xl mx-auto px-4">
        <h2 className="section-title text-center">4つの活動の柱</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {PILLARS.map((p, i) => (
            <div key={i} className={`card p-6 text-center border-t-4 ${p.color}`}>
              <div className="text-5xl mb-4">{p.icon}</div>
              <h3 className="font-black text-primary mb-2">{p.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="section-title text-center">年間スケジュール</h2>
          <p className="section-subtitle text-center">2025年度の活動予定</p>
          <div className="relative mt-10">
            <div className="absolute left-16 top-0 bottom-0 w-0.5 bg-gray-200" />
            {TIMELINE.map((t, i) => (
              <div key={i} className="flex gap-4 mb-6 relative">
                <div className="w-14 text-right flex-shrink-0">
                  <span className="font-display font-black text-sm text-accent">{t.month}</span>
                </div>
                <div className="w-3 h-3 rounded-full bg-accent mt-1.5 flex-shrink-0 relative z-10" />
                <div className="card p-4 flex-1">
                  <div className="font-black text-primary">{t.event}</div>
                  <div className="text-gray-500 text-xs mt-1">{t.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[['年間', '8回+', 'イベント開催'], ['延べ', '150名+', '参加者数'], ['3年', '継続', '活動歴'], ['15名', 'アクティブ', 'メンバー']].map(([label, num, sub], i) => (
            <div key={i}>
              <div className="text-white/60 text-xs mb-1">{label}</div>
              <div className="font-display font-black text-3xl text-accent2">{num}</div>
              <div className="text-white/60 text-xs mt-1">{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-black text-2xl text-primary mb-4">一緒に活動しませんか？</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/join"   className="btn-primary px-8 py-3">参加方法を見る →</Link>
            <Link href="/events" className="btn-outline px-8 py-3">イベント情報</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
