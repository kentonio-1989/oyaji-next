import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'イベント情報' }

const UPCOMING = [
  { date: '2025年7月11日（金）', title: '川遊び', status: '申込受付中', statusColor: 'badge-orange',
    location: '未定', time: '未定（決まり次第お知らせします）', fee: '未定',
    note: '詳細は確定次第LINEとこのページでお知らせします', desc: '夏の定番イベント！川で思いっきり遊びましょう。子どもも大人も全力で楽しみます。',
    checklist: ['着替え（2〜3セット推奨）', 'タオル（大きめ）', '日焼け止め', '水筒・飲み物', '帽子', 'サンダル（川遊び用）'] },
  { date: '2025年9月（日程未定）', title: '校庭キャンプ', status: '計画中', statusColor: 'badge-navy',
    location: '白山市立松任小学校 校庭（予定）', time: '未定', fee: '未定',
    note: '日程・詳細は決まり次第お知らせします', desc: '学校の校庭に泊まる、特別な一夜。子どもたちの思い出に残る体験を作ります。', checklist: null },
  { date: '2025年10月（日程未定）', title: '餅つき', status: '計画中', statusColor: 'badge-navy',
    location: '未定', time: '未定', fee: '未定',
    note: '日程・詳細は決まり次第お知らせします', desc: 'みんなで餅つき体験。つきたてのお餅を一緒に楽しみましょう。親子参加大歓迎！', checklist: null },
]

const PAST = [
  { date: '2025年7月1日', title: '除草作業', participants: '15名参加', result: '校庭・外周の草刈り完了' },
  { date: '2025年5月10日', title: '運動会サポート', participants: '12名参加', result: 'テント設営・競技補助・後片付け' },
  { date: '2025年4月20日', title: '2025年度総会', participants: '全会員', result: '役員改選・年間計画策定' },
]

export default function EventsPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">EVENTS</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">イベント情報</h1>
          <p className="text-white/70">2025年度の活動スケジュールです。</p>
        </div>
      </div>

      {/* Featured event */}
      <section className="py-20 max-w-5xl mx-auto px-4">
        <h2 className="section-title">次回イベント</h2>
        <div className="card p-8 border-l-8 border-accent mb-4">
          <div className="flex flex-wrap items-start gap-4 mb-4">
            <span className="badge badge-orange text-sm px-3 py-1">{UPCOMING[0].status}</span>
            <span className="text-gray-500 text-sm">{UPCOMING[0].date}</span>
          </div>
          <h3 className="font-display font-black text-4xl text-primary mb-4">{UPCOMING[0].title}</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">{UPCOMING[0].desc}</p>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {[['📍 開催場所', UPCOMING[0].location], ['⏰ 時間', UPCOMING[0].time], ['💰 参加費', UPCOMING[0].fee], ['📝 備考', UPCOMING[0].note]].map(([label, val], i) => (
              <div key={i} className="bg-gray-50 rounded p-3">
                <div className="text-xs text-gray-500 mb-1">{label}</div>
                <div className="font-bold text-primary text-sm">{val}</div>
              </div>
            ))}
          </div>
          {UPCOMING[0].checklist && (
            <div className="bg-accent/5 border border-accent/20 rounded-md p-4 mb-6">
              <p className="font-black text-accent mb-2 text-sm">持ち物チェックリスト</p>
              <ul className="grid sm:grid-cols-2 gap-1">
                {UPCOMING[0].checklist.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700"><span className="text-secondary">✓</span>{item}</li>
                ))}
              </ul>
            </div>
          )}
          <Link href="/contact" className="btn-primary">参加申込・お問合せ →</Link>
        </div>

        {/* Other upcoming */}
        <h2 className="section-title mt-16 mb-6">今後の予定</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {UPCOMING.slice(1).map((ev, i) => (
            <div key={i} className="card p-6">
              <span className={`badge ${ev.statusColor} text-xs mb-2`}>{ev.status}</span>
              <div className="text-gray-500 text-xs mb-1">{ev.date}</div>
              <h3 className="font-black text-lg text-primary mb-2">{ev.title}</h3>
              <p className="text-gray-500 text-sm mb-3 leading-relaxed">{ev.desc}</p>
              <div className="text-xs text-gray-400">📍 {ev.location}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Past events */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-title">2025年度 実施済みイベント</h2>
          <div className="space-y-3 mt-6">
            {PAST.map((p, i) => (
              <div key={i} className="bg-white rounded-md p-4 flex flex-wrap items-center gap-4 border border-gray-200">
                <span className="badge badge-navy text-xs">{p.date}</span>
                <span className="font-black text-primary">{p.title}</span>
                <span className="text-gray-500 text-sm">{p.participants}</span>
                <span className="text-gray-400 text-xs ml-auto">{p.result}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Participation form */}
      <section className="py-20 max-w-2xl mx-auto px-4">
        <h2 className="section-title text-center">参加申込</h2>
        <p className="text-gray-500 text-sm text-center mb-8">下記フォームまたはお問合せページからお申し込みください。</p>
        <div className="text-center">
          <Link href="/contact" className="btn-primary text-base px-10 py-4">参加申込・お問合せフォーム →</Link>
        </div>
      </section>
    </div>
  )
}
