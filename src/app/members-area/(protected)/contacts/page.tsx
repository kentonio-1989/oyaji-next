'use client'
import { useState } from 'react'
import { CONTACTS_DATA } from '@/data/contacts'

export default function ContactsPage() {
  const [query, setQuery] = useState('')

  const filtered = CONTACTS_DATA.filter(c =>
    c.name.includes(query) || c.role.includes(query) || c.grade.includes(query)
  )

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">👥</span>
        <h1 className="font-black text-2xl text-members">連絡網</h1>
      </div>
      <p className="text-gray-500 text-sm mb-6">会員全員の連絡先一覧です。外部への共有・転載は禁止です。</p>

      <input
        type="search"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="名前・役割・学年で検索…"
        className="w-full border-2 border-gray-200 rounded-sm px-4 py-2.5 text-sm mb-6 focus:border-members focus:outline-none"
      />

      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>役割</th><th>氏名</th><th>学年</th><th>電話番号</th><th>メール</th><th>LINE</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={i}>
                <td>
                  <span className={`badge text-white text-xs ${c.role === '会長' || c.role === '副会長' ? 'badge-orange' : c.role === '書記' || c.role === '会計' ? 'badge-navy' : 'bg-gray-400'}`}>
                    {c.role}
                  </span>
                </td>
                <td className="font-black">{c.name}</td>
                <td className="text-gray-500">{c.grade}</td>
                <td><a href={`tel:${c.phone}`} className="text-members-accent font-bold text-sm">{c.phone}</a></td>
                <td className="text-gray-600 text-xs">{c.email}</td>
                <td className="text-gray-500 text-xs">{c.line}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-gray-400 py-8">該当するメンバーが見つかりませんでした。</p>
      )}
    </div>
  )
}
