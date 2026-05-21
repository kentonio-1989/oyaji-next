import { ROLES_DATA } from '@/data/roles'

export default function RolesPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">📋</span>
        <h1 className="font-black text-2xl text-members">役割分担表</h1>
      </div>
      <p className="text-gray-500 text-sm mb-8">イベントごとの担当者・役割一覧です。</p>

      <div className="space-y-8">
        {ROLES_DATA.map((ev, i) => (
          <div key={i}>
            <h2 className="font-black text-members bg-members-light border-l-4 border-members-accent px-4 py-3 rounded-r-sm mb-4 text-sm">
              {ev.event}
            </h2>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead><tr><th>担当業務</th><th>担当者</th></tr></thead>
                <tbody>
                  {ev.roles.map((r, j) => (
                    <tr key={j}>
                      <td className="font-bold">{r.task}</td>
                      <td>{r.person}</td>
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
