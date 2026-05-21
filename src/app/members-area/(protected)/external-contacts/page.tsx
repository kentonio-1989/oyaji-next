import { EXTERNAL_DATA } from '@/data/external'

export default function ExternalContactsPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">📞</span>
        <h1 className="font-black text-2xl text-members">関係各所連絡先</h1>
      </div>
      <p className="text-gray-500 text-sm mb-2">学校・PTA・行政・緊急連絡先などの一覧です。</p>
      <div className="bg-emergency-bg border border-emergency rounded-md px-4 py-2 mb-8 text-xs text-emergency font-bold">
        ⚠️ この情報は会員限定です。外部への共有・転載は禁止です。
      </div>

      <div className="space-y-8">
        {EXTERNAL_DATA.map((section, i) => (
          <div key={i}>
            <h2 className="font-black text-members bg-members-light border-l-4 border-members-accent px-4 py-3 rounded-r-sm mb-4 text-sm flex items-center gap-2">
              <span>{section.icon}</span>{section.category}
            </h2>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead><tr><th>名称・担当</th><th>電話番号</th><th>備考</th></tr></thead>
                <tbody>
                  {section.contacts.map((c, j) => (
                    <tr key={j}>
                      <td className="font-bold">{c.name}</td>
                      <td>
                        <a href={`tel:${c.phone.replace(/-/g, '')}`} className="text-members-accent font-black text-sm">
                          {c.phone}
                        </a>
                      </td>
                      <td className="text-gray-400 text-xs">{c.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
