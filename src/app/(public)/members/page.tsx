import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'メンバー紹介' }

const OFFICERS = [
  { role: '会長',   name: '山田 太郎', grade: '5年生の父', desc: '会の方向性を決めるリーダー。BBQの火起こしは誰にも負けない自信あり！' },
  { role: '副会長', name: '鈴木 健一', grade: '4年生の父', desc: '会長の右腕。イベント前日の準備が一番の得意技。「とにかく頼りになる男」。' },
  { role: '書記',   name: '鈴木 誠',   grade: '3年生の父', desc: '議事録・連絡・ウェブ管理を担当。丁寧な仕事ぶりで会の記録を支えています。' },
  { role: '会計',   name: '田中 浩',   grade: '2年生の父', desc: '会計管理と備品管理を担当。几帳面さで会の財政を安心して任せられる存在。' },
]

const GENERAL = [
  { name: '中村 浩二', grade: '6年生の父', icon: '🔧', desc: 'DIY・設備系全般を担当。テント設営は中村さんがいれば百人力。' },
  { name: '松本 浩',   grade: '3年生の父', icon: '🏥', desc: '救急セット管理担当。川遊びイベントの安全監視役も務めています。' },
  { name: '佐藤 裕',   grade: '1年生の父', icon: '🍳', desc: '料理担当。BBQの味付けは佐藤さんにかかっています。' },
  { name: '加藤 正',   grade: '5年生の父', icon: '🚗', desc: '機材・備品の運搬担当。大きな車でいつも助かっています。' },
  { name: '伊藤 剛',   grade: '4年生の父', icon: '📸', desc: '写真・動画記録担当。おやじの会の思い出を映像で残してくれています。' },
  { name: '渡辺 誠',   grade: '2年生の父', icon: '🎤', desc: '司会・進行が得意。イベントの雰囲気を盛り上げる大事な存在。' },
  { name: '小林 俊',   grade: '6年生の父', icon: '🌾', desc: '地元農家との橋渡し役。焼き芋のサツマイモ仕入れを毎年担当。' },
  { name: '高橋 明',   grade: '1年生の父', icon: '⚡', desc: '2025年度から参加の新メンバー。フットワーク軽く活躍中！' },
]

export default function MembersPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">MEMBERS</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">メンバー紹介</h1>
          <p className="text-white/70">2025年度 活動メンバーのご紹介です。</p>
        </div>
      </div>

      {/* Officers */}
      <section className="py-20 max-w-5xl mx-auto px-4">
        <h2 className="section-title">役員</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {OFFICERS.map((m, i) => (
            <div key={i} className="card p-6 text-center border-t-4 border-accent">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-[#2a3f6f] flex items-center justify-center mx-auto mb-4">
                <span className="font-display font-black text-2xl text-white">{m.name[0]}</span>
              </div>
              <div className="badge badge-orange mb-2 text-xs">{m.role}</div>
              <h3 className="font-black text-primary text-lg mb-1">{m.name}</h3>
              <p className="text-gray-400 text-xs mb-3">{m.grade}</p>
              <p className="text-gray-500 text-xs leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* General members */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-title">一般会員</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {GENERAL.map((m, i) => (
              <div key={i} className="card p-5 text-center">
                <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3 text-2xl">
                  {m.icon}
                </div>
                <h3 className="font-black text-primary mb-1">{m.name}</h3>
                <p className="text-gray-400 text-xs mb-2">{m.grade}</p>
                <p className="text-gray-500 text-xs leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruit */}
      <section className="py-16 text-center">
        <div className="max-w-xl mx-auto px-4">
          <div className="text-4xl mb-4">🤝</div>
          <h2 className="font-black text-2xl text-primary mb-3">仲間を募集中！</h2>
          <p className="text-gray-500 mb-6 text-sm leading-relaxed">現在15名で活動中。もっと仲間が増えると、もっと楽しくなります。入会はいつでもOKです。</p>
          <a href="/join" className="btn-primary px-8 py-3">参加方法を見る →</a>
        </div>
      </section>
    </div>
  )
}
