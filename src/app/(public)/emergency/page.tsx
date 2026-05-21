import type { Metadata } from 'next'

export const metadata: Metadata = { title: '緊急連絡・お知らせ' }

const NOTICES = [
  { date: '2025-07-01', type: '通常開催',  typeColor: 'badge-green',   title: '除草作業 通常開催', content: '予定通り2025年7月1日（火）7:00〜実施しました。' },
  { date: '2024-08-10', type: '通常開催',  typeColor: 'badge-green',   title: '川遊びBBQ 通常開催', content: '天候が回復し予定通り実施しました。' },
  { date: '2024-01-24', type: '中止',      typeColor: 'badge-orange',  title: '除草作業 中止',      content: '当日早朝の大雨により中止しました。次回は別途日程調整します。' },
]

export default function EmergencyPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">EMERGENCY</div>
          <h1 className="font-display font-black text-4xl mb-4">緊急連絡・お知らせ</h1>
          <p className="text-white/70">イベントの中止・変更情報をここで確認できます。</p>
        </div>
      </div>

      {/* Current status */}
      <section className="py-12 max-w-3xl mx-auto px-4">
        <div className="bg-secondary/10 border-2 border-secondary rounded-md p-6 text-center mb-10">
          <div className="text-5xl mb-3">✅</div>
          <h2 className="font-black text-2xl text-secondary mb-2">現在：通常状態</h2>
          <p className="text-gray-600 text-sm">特別なお知らせはありません。次のイベントは通常通り開催予定です。</p>
        </div>

        {/* Recent notices */}
        <h2 className="font-black text-xl text-primary mb-4">最近のお知らせ</h2>
        <div className="space-y-3 mb-12">
          {NOTICES.map((n, i) => (
            <div key={i} className="card p-5 flex items-start gap-4">
              <span className={`badge ${n.typeColor} text-xs flex-shrink-0 mt-0.5`}>{n.type}</span>
              <div>
                <p className="text-gray-400 text-xs mb-1">{n.date}</p>
                <p className="font-black text-primary text-sm mb-1">{n.title}</p>
                <p className="text-gray-600 text-sm">{n.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Notification methods */}
        <h2 className="font-black text-xl text-primary mb-4">お知らせの受け取り方</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="card p-5">
            <h3 className="font-black text-primary mb-2">📱 LINEグループ</h3>
            <p className="text-gray-500 text-sm leading-relaxed">最も速い通知方法。メンバーの方はLINEオープンチャットへ参加してください。</p>
          </div>
          <div className="card p-5">
            <h3 className="font-black text-primary mb-2">🌐 このページ</h3>
            <p className="text-gray-500 text-sm leading-relaxed">このページと、トップページの緊急バナーで案内します。イベント当日の朝に必ずご確認ください。</p>
          </div>
        </div>
      </section>
    </div>
  )
}
