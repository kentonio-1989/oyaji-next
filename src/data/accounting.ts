export interface Transaction {
  date: string
  type: '収入' | '支出'
  item: string
  amount: number
  balance: number
}

export interface Equipment {
  item: string
  qty: number | string
  location: string
  condition: string
}

export interface AccountingData {
  balance: { income: number; expense: number; balance: number; updated: string }
  transactions: Transaction[]
  equipment: Equipment[]
}

export const ACCOUNTING_DATA: AccountingData = {
  balance: { income: 12500, expense: 8200, balance: 4300, updated: '2025年7月1日' },
  transactions: [
    { date: '2025-07-01', type: '支出', item: '除草作業 飲料代',       amount: -1800, balance: 4300 },
    { date: '2025-06-15', type: '収入', item: 'BBQ参加費（前払い）',   amount: 5000,  balance: 6100 },
    { date: '2025-05-03', type: '支出', item: '運動会 テント設営用品', amount: -2400, balance: 1100 },
    { date: '2025-04-20', type: '収入', item: '繰越金（前年度）',       amount: 3200,  balance: 3500 },
    { date: '2025-04-01', type: '支出', item: '総会 場所代',            amount: -4000, balance: 300  },
    { date: '2025-04-01', type: '収入', item: '新年度 協賛金',          amount: 4300,  balance: 4300 },
  ],
  equipment: [
    { item: 'バーベキューコンロ（大）', qty: 2,        location: '学校倉庫',         condition: '良好'     },
    { item: 'バーベキューコンロ（小）', qty: 3,        location: '学校倉庫',         condition: '良好'     },
    { item: '炭（残量）',               qty: '約10kg', location: '学校倉庫',         condition: '—'        },
    { item: '草刈り機',                 qty: 1,        location: '学校倉庫',         condition: '要メンテ' },
    { item: '刈り払い機',               qty: 2,        location: '学校倉庫',         condition: '良好'     },
    { item: 'テント（運動会用）',        qty: 4,        location: '学校倉庫',         condition: '良好'     },
    { item: '一輪車',                   qty: 3,        location: '学校倉庫',         condition: '良好'     },
    { item: 'スコップ（雪かき用）',      qty: 8,        location: '学校倉庫',         condition: '良好'     },
    { item: '救急セット',               qty: 1,        location: '松本 浩（預かり）', condition: '要補充確認' },
  ],
}
