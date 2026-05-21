import type { Metadata } from 'next'

export const metadata: Metadata = { title: '関連リンク' }

const LINKS = [
  { icon: '🏫', title: '白山市立松任小学校', desc: '学校公式ウェブサイト。学校からのお知らせや行事日程はこちらをご確認ください。', url: 'https://cms.ishikawa-c.ed.jp/mattoe/', label: '学校ウェブサイトへ' },
  { icon: '🏛️', title: '白山市教育委員会',   desc: '白山市の教育行政・補助金情報などはこちらから。', url: '#', label: 'サイトへ' },
  { icon: '👨‍👩‍👧‍👦', title: 'PTA（松任小学校）', desc: 'PTAとおやじの会は協力して学校行事を支えています。', url: '#', label: 'PTAサイトへ' },
  { icon: '🏘️', title: '松任地区自治会連合会', desc: '地域との連携窓口。地域行事の際には協力関係があります。', url: '#', label: 'サイトへ' },
]

export default function LinksPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">LINKS</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">関連リンク</h1>
          <p className="text-white/70">おやじの会と関係のある団体・機関のリンクです。</p>
        </div>
      </div>

      <section className="py-20 max-w-3xl mx-auto px-4">
        <div className="space-y-4">
          {LINKS.map((l, i) => (
            <a
              key={i}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-6 flex items-center gap-5 no-underline hover:border-accent transition-colors border border-transparent"
            >
              <div className="text-4xl flex-shrink-0">{l.icon}</div>
              <div className="flex-1 min-w-0">
                <h3 className="font-black text-primary mb-1">{l.title}</h3>
                <p className="text-gray-500 text-sm">{l.desc}</p>
              </div>
              <span className="text-accent font-bold text-sm flex-shrink-0">{l.label} →</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
