const DRIVE_FOLDERS = [
  { title: '2025年度 写真フォルダ',    desc: '除草作業・川遊びBBQ（予定）など ／ Googleドライブ', href: '#' },
  { title: '2024年度 写真フォルダ',    desc: '川遊び・焼き芋・スポーツ交流会・雪かきなど全イベント ／ Googleドライブ', href: '#' },
  { title: '2023年度以前 写真フォルダ', desc: 'アーカイブ ／ Googleドライブ', href: '#' },
]

export default function PhotosPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">📷</span>
        <h1 className="font-black text-2xl text-members">写真データ</h1>
      </div>

      <div className="bg-emergency-bg border border-emergency rounded-md px-4 py-2 mb-6 text-xs text-emergency font-bold">
        ⚠️ 掲載許可のない写真の外部共有・SNS投稿は禁止です。必ず各自でご確認ください。
      </div>

      <p className="text-gray-500 text-sm mb-6">
        高解像度写真・非公開写真はGoogleドライブで管理しています。下記リンクよりアクセスしてください。<br />
        アクセス権限がない場合は書記（鈴木）にご連絡ください。
      </p>

      <div className="space-y-3 mb-8">
        {DRIVE_FOLDERS.map((f, i) => (
          <a
            key={i}
            href={f.href}
            className="card p-5 flex items-center gap-4 no-underline hover:border-members-accent border border-transparent transition-colors"
          >
            <span className="text-4xl flex-shrink-0">📁</span>
            <div className="flex-1 min-w-0">
              <div className="font-black text-members text-sm">{f.title}</div>
              <div className="text-gray-400 text-xs mt-0.5">{f.desc}</div>
            </div>
            <span className="text-members-accent font-bold text-lg flex-shrink-0">→</span>
          </a>
        ))}
      </div>

      <div className="bg-members-light rounded-md p-5 mb-4">
        <h3 className="font-black text-members text-sm mb-2">📤 写真をアップロードする</h3>
        <p className="text-gray-500 text-sm leading-relaxed">イベントで撮影した写真は上記Googleドライブの該当フォルダに直接アップロードしてください。掲載可否が不明な写真は「確認待ち」フォルダへ。</p>
      </div>

      <div className="border border-gray-200 rounded-md p-5">
        <h3 className="font-black text-members text-sm mb-2">📋 公開ギャラリーへの掲載申請</h3>
        <p className="text-gray-500 text-sm leading-relaxed">一般公開ページのギャラリーに掲載したい写真がある場合は、本人の掲載許可確認の上、書記（鈴木）にご連絡ください。</p>
      </div>
    </div>
  )
}
