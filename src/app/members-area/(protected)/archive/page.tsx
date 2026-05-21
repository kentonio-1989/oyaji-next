import Link from 'next/link'

export default function ArchivePage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">📦</span>
        <h1 className="font-black text-2xl text-members">過去データ保管</h1>
      </div>
      <p className="text-gray-500 text-sm mb-8">年度別の活動記録・資料アーカイブです。</p>

      <div className="space-y-4">
        {/* 2025 - current */}
        <div className="border-2 border-members-accent rounded-md overflow-hidden">
          <div className="bg-members-accent px-5 py-3 flex justify-between items-center">
            <span className="text-white font-black">2025年度（現在）</span>
            <span className="badge bg-white/25 text-white text-xs">進行中</span>
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded">
              <span className="text-xl">📊</span>
              <div>
                <div className="font-black text-sm text-primary">年間活動計画書</div>
                <div className="text-gray-400 text-xs">2025年4月 作成</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded">
              <span className="text-xl">📋</span>
              <div>
                <div className="font-black text-sm text-primary">各月 議事録（随時更新）</div>
                <div className="text-gray-400 text-xs">→ <Link href="/members-area/documents" className="text-members-accent">会議資料ページ</Link>で管理</div>
              </div>
            </div>
          </div>
        </div>

        {/* 2024 */}
        <div className="border border-gray-200 rounded-md overflow-hidden">
          <div className="bg-members px-5 py-3">
            <span className="text-white font-black">2024年度</span>
          </div>
          <div className="p-4 space-y-3">
            {[
              ['📊', '2024年度 活動報告書・決算報告', '2025年3月作成'],
              ['📋', '総会議事録 / 各月議事録（12件）', '2024年4月〜2025年3月'],
              ['📷', '活動写真アーカイブ（高解像度）', '→ 写真データページ'],
            ].map(([icon, name, meta], i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                <span className="text-xl">{icon}</span>
                <div>
                  <div className="font-black text-sm text-primary">{name}</div>
                  <div className="text-gray-400 text-xs">{meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2023 */}
        <div className="border border-gray-200 rounded-md overflow-hidden">
          <div className="bg-members px-5 py-3">
            <span className="text-white font-black">2023年度</span>
          </div>
          <div className="p-4 space-y-3">
            {[
              ['📊', '2023年度 活動報告書・決算報告', '2024年3月作成'],
              ['📋', '議事録一覧（12件）', '2023年4月〜2024年3月'],
            ].map(([icon, name, meta], i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                <span className="text-xl">{icon}</span>
                <div>
                  <div className="font-black text-sm text-primary">{name}</div>
                  <div className="text-gray-400 text-xs">{meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-gray-200 rounded-md p-5 text-center text-gray-400 text-sm">
          2022年度以前のデータは会長（山田）が保管しています。必要な場合はご連絡ください。
        </div>
      </div>
    </div>
  )
}
