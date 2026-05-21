import Link from 'next/link'

const CARDS = [
  { href: '/members-area/archive',           icon: '📦', title: '過去データ保管',    desc: '年度別の活動記録・資料アーカイブ' },
  { href: '/members-area/documents',         icon: '📄', title: '会議資料',          desc: '議事録・活動計画書・参加者リスト' },
  { href: '/members-area/photos',            icon: '📷', title: '写真データ',        desc: '高解像度写真・非公開写真管理' },
  { href: '/members-area/contacts',          icon: '👥', title: '連絡網',            desc: 'メンバー全員の連絡先一覧' },
  { href: '/members-area/roles',             icon: '📋', title: '役割分担表',        desc: 'イベントごとの担当者一覧' },
  { href: '/members-area/manual',            icon: '📖', title: '運営マニュアル',    desc: 'イベント運営の手順・注意事項' },
  { href: '/members-area/accounting',        icon: '💴', title: '会計・備品',        desc: '収支管理・備品在庫リスト' },
  { href: '/members-area/external-contacts', icon: '📞', title: '関係各所連絡先',   desc: '学校・PTA・行政・緊急連絡先' },
]

export default function DashboardPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">🏠</span>
        <h1 className="font-black text-2xl text-members">ダッシュボード</h1>
      </div>
      <p className="text-gray-500 text-sm mb-6">おやじの会 会員専用エリアへようこそ。</p>

      {/* Announcement */}
      <div className="bg-accent/10 border border-accent/30 rounded-md p-4 mb-8">
        <p className="font-black text-accent text-sm mb-1">📢 お知らせ</p>
        <p className="text-gray-700 text-sm">川遊び＆BBQの参加者リストを更新しました。会議資料ページをご確認ください。（2025.7.25）</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {CARDS.map((c, i) => (
          <Link
            key={i}
            href={c.href}
            className="card p-5 flex items-start gap-4 no-underline hover:border-members border border-transparent transition-colors"
          >
            <div className="text-3xl flex-shrink-0">{c.icon}</div>
            <div>
              <h2 className="font-black text-members text-base mb-1">{c.title}</h2>
              <p className="text-gray-500 text-xs leading-relaxed">{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
