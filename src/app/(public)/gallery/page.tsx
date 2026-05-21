'use client'
import { useState } from 'react'

const REPORTS = [
  { id: 1, year: 2025, type: 'clean',  emoji: '🌿', title: '除草作業 2025',     date: '2025年7月1日',   participants: 15, desc: '校庭と外周の草刈りを実施。暑い中15名が集まってくれました！' },
  { id: 2, year: 2025, type: 'event',  emoji: '🏃', title: '運動会サポート',     date: '2025年5月10日',  participants: 12, desc: 'テント設営・競技補助・後片付けを12名でサポート。' },
  { id: 3, year: 2025, type: 'event',  emoji: '👥', title: '2025年度総会',      date: '2025年4月20日',  participants: 15, desc: '役員改選と年間計画を策定しました。' },
  { id: 4, year: 2024, type: 'event',  emoji: '🍖', title: '川遊び＆BBQ 2024',  date: '2024年8月10日',  participants: 45, desc: '子ども25名、大人20名が参加！過去最高の盛り上がりでした。' },
  { id: 5, year: 2024, type: 'event',  emoji: '🍠', title: '焼き芋イベント',     date: '2024年10月19日', participants: 38, desc: '○○農園さんの大きなサツマイモで焼き芋。子どもに大好評！' },
  { id: 6, year: 2024, type: 'clean',  emoji: '❄️', title: '雪かき奉仕',        date: '2024年2月5日',   participants: 8,  desc: '大雪の翌朝、8名で登校路を除雪。学校から感謝状をいただきました。' },
  { id: 7, year: 2024, type: 'event',  emoji: '🏸', title: 'スポーツ交流会',    date: '2024年11月23日', participants: 30, desc: '親子バドミントン大会。思ったより白熱した！' },
  { id: 8, year: 2024, type: 'clean',  emoji: '🌿', title: '除草作業 2024',     date: '2024年7月7日',   participants: 13, desc: '草刈り機2台・刈払機2台で一気に仕上げました。' },
  { id: 9, year: 2024, type: 'event',  emoji: '🏃', title: '運動会サポート',    date: '2024年5月11日',  participants: 11, desc: 'テント4張の設営を担当。先生方にも喜ばれました。' },
]

const FILTERS = [
  { value: 'all',   label: 'すべて' },
  { value: '2025',  label: '2025年度' },
  { value: '2024',  label: '2024年度' },
  { value: 'event', label: 'イベント' },
  { value: 'clean', label: '環境整備' },
]

export default function GalleryPage() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState<(typeof REPORTS)[0] | null>(null)

  const filtered = REPORTS.filter(r => {
    if (filter === 'all')   return true
    if (filter === '2025')  return r.year === 2025
    if (filter === '2024')  return r.year === 2024
    if (filter === 'event') return r.type === 'event'
    if (filter === 'clean') return r.type === 'clean'
    return true
  })

  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">GALLERY</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">活動報告</h1>
          <p className="text-white/70">これまでの活動の様子をご覧ください。</p>
        </div>
      </div>

      <section className="py-12 max-w-6xl mx-auto px-4">
        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 text-sm font-black rounded-sm transition-colors
                ${filter === f.value ? 'bg-accent text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(r => (
            <button
              key={r.id}
              onClick={() => setLightbox(r)}
              className="card overflow-hidden text-left hover:shadow-lg transition-all duration-200 hover:-translate-y-1 w-full"
            >
              <div className="bg-gradient-to-br from-primary to-[#2a3f6f] h-48 flex items-center justify-center">
                <span className="text-7xl">{r.emoji}</span>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="badge badge-navy text-xs">{r.year}年度</span>
                  <span className="badge badge-orange text-xs">{r.type === 'event' ? 'イベント' : '環境整備'}</span>
                </div>
                <h3 className="font-black text-primary mb-1">{r.title}</h3>
                <p className="text-gray-500 text-xs mb-2">{r.date} / {r.participants}名参加</p>
                <p className="text-gray-600 text-sm line-clamp-2">{r.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="bg-white rounded-lg max-w-lg w-full overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="bg-gradient-to-br from-primary to-[#2a3f6f] h-64 flex items-center justify-center">
              <span className="text-9xl">{lightbox.emoji}</span>
            </div>
            <div className="p-6">
              <div className="flex gap-2 mb-3">
                <span className="badge badge-navy">{lightbox.year}年度</span>
                <span className="badge badge-orange">{lightbox.type === 'event' ? 'イベント' : '環境整備'}</span>
              </div>
              <h3 className="font-black text-2xl text-primary mb-1">{lightbox.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{lightbox.date} / {lightbox.participants}名参加</p>
              <p className="text-gray-700 leading-relaxed">{lightbox.desc}</p>
              <button onClick={() => setLightbox(null)} className="mt-4 text-gray-400 hover:text-gray-600 text-sm">× 閉じる</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
