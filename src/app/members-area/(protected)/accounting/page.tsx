import { ACCOUNTING_DATA } from '@/data/accounting'

export default function AccountingPage() {
  const { balance: b, transactions, equipment } = ACCOUNTING_DATA

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">💴</span>
        <h1 className="font-black text-2xl text-members">会計・備品</h1>
      </div>
      <p className="text-gray-500 text-sm mb-8">収支状況・取引履歴・備品在庫を管理します。</p>

      {/* Balance summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <div className="bg-members-light rounded-md p-5 text-center">
          <div className="text-xs text-gray-500 mb-2">収入合計</div>
          <div className="font-display font-black text-3xl text-secondary">¥{b.income.toLocaleString()}</div>
        </div>
        <div className="bg-members-light rounded-md p-5 text-center">
          <div className="text-xs text-gray-500 mb-2">支出合計</div>
          <div className="font-display font-black text-3xl text-emergency">¥{b.expense.toLocaleString()}</div>
        </div>
        <div className="bg-members rounded-md p-5 text-center">
          <div className="text-xs text-white/70 mb-2">現在残高</div>
          <div className="font-display font-black text-3xl text-white">¥{b.balance.toLocaleString()}</div>
          <div className="text-white/40 text-xs mt-1">{b.updated} 更新</div>
        </div>
      </div>

      {/* Transactions */}
      <h2 className="font-black text-members text-lg mb-4 pb-2 border-b-2 border-gray-200">取引履歴</h2>
      <div className="overflow-x-auto mb-10">
        <table className="data-table">
          <thead>
            <tr><th>日付</th><th>種別</th><th>内容</th><th className="text-right">金額</th><th className="text-right">残高</th></tr>
          </thead>
          <tbody>
            {transactions.map((t, i) => (
              <tr key={i}>
                <td className="whitespace-nowrap text-gray-500">{t.date}</td>
                <td>
                  <span className={`badge text-white text-xs ${t.type === '収入' ? 'bg-secondary' : 'bg-emergency'}`}>{t.type}</span>
                </td>
                <td>{t.item}</td>
                <td className={`text-right font-black ${t.amount > 0 ? 'text-secondary' : 'text-emergency'}`}>
                  {t.amount > 0 ? '+' : ''}¥{t.amount.toLocaleString()}
                </td>
                <td className="text-right text-gray-600">¥{t.balance.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Equipment */}
      <h2 className="font-black text-members text-lg mb-4 pb-2 border-b-2 border-gray-200">備品在庫リスト</h2>
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr><th>備品名</th><th className="text-center">数量</th><th>保管場所</th><th>状態</th></tr>
          </thead>
          <tbody>
            {equipment.map((e, i) => (
              <tr key={i}>
                <td className="font-bold">{e.item}</td>
                <td className="text-center">{e.qty}</td>
                <td className="text-gray-500">{e.location}</td>
                <td>
                  <span className={`text-xs font-black ${
                    e.condition === '良好' ? 'text-secondary' :
                    e.condition === '要メンテ' || e.condition === '要補充確認' ? 'text-accent' : 'text-gray-400'
                  }`}>{e.condition}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-gray-400 text-xs mt-3">備品の追加・状態変更は会計担当（田中）にご連絡ください。</p>
    </div>
  )
}
