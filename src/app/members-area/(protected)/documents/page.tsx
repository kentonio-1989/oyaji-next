import Link from 'next/link'

const FILES_2025 = [
  { icon: '📋', name: '2025年度 総会 議事録',              meta: '2025年4月20日 ／ 作成：鈴木 誠',          badge: 'PDF' },
  { icon: '📊', name: '2025年度 年間活動計画書',            meta: '2025年4月20日 ／ 作成：中村 浩二',        badge: 'PDF' },
  { icon: '👥', name: '川遊び&BBQ 参加者リスト（7月25日時点）', meta: '2025年7月25日更新 ／ 参加予定 23名', badge: '最新' },
  { icon: '📋', name: '7月 定例ミーティング 議事録',        meta: '2025年7月10日 ／ 出席 8名',             badge: 'PDF' },
]

const FILES_2024 = [
  { icon: '📋', name: '2024年度 総会 議事録',            meta: '2024年4月21日',  badge: null },
  { icon: '📊', name: '2024年度 活動報告書・決算報告',   meta: '2025年3月31日',  badge: null },
]

function FileItem({ icon, name, meta, badge }: { icon: string; name: string; meta: string; badge: string | null }) {
  return (
    <div className="flex items-center gap-4 p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
      <span className="text-2xl flex-shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="font-black text-sm text-primary truncate">{name}</div>
        <div className="text-gray-400 text-xs mt-0.5">{meta}</div>
      </div>
      {badge && (
        <span className={`badge flex-shrink-0 text-xs ${badge === '最新' ? 'badge-green' : 'badge-navy'}`}>{badge}</span>
      )}
    </div>
  )
}

export default function DocumentsPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">📄</span>
        <h1 className="font-black text-2xl text-members">会議資料</h1>
      </div>
      <p className="text-gray-500 text-sm mb-8">議事録・活動計画書・参加者リストなどを管理します。</p>

      <h2 className="font-black text-members border-b-2 border-gray-200 pb-2 mb-0 text-base">2025年度</h2>
      <div className="border border-gray-200 rounded-md mb-8">
        {FILES_2025.map((f, i) => <FileItem key={i} {...f} />)}
      </div>

      <h2 className="font-black text-members border-b-2 border-gray-200 pb-2 mb-0 text-base">2024年度（アーカイブ）</h2>
      <div className="border border-gray-200 rounded-md mb-8">
        {FILES_2024.map((f, i) => <FileItem key={i} {...f} />)}
      </div>

      <div className="bg-members-light rounded-md p-5 text-sm">
        <p className="font-black text-members mb-1">📎 ファイルの追加・更新</p>
        <p className="text-gray-500">GoogleドライブのリンクをこのページにするなどWebページに追加することで共有できます。更新は書記（鈴木）にご連絡ください。</p>
      </div>
    </div>
  )
}
