'use client'
import { useState } from 'react'

const CATEGORIES = [
  {
    title: '参加・入会について',
    icon: '👥',
    items: [
      { q: '会費はかかりますか？',                   a: '年会費は無料です。イベントによって材料費・参加費（数百円〜）がかかることがありますが、強制ではありません。' },
      { q: '毎回参加しないといけませんか？',           a: 'いいえ。「できる人が、できる時に参加する」が基本方針です。年1回の参加でも歓迎しています。' },
      { q: '入会の手続きはどうすればいいですか？',     a: 'お問合せフォームから「入会したい」とご連絡ください。会長から連絡先をお知らせします。手続きは最小限です。' },
      { q: '父親以外（祖父、叔父）も参加できますか？', a: '男性保護者または男性の後見人であれば参加できます。詳しくは一度ご相談ください。' },
      { q: '子どもが卒業したらどうなりますか？',       a: '卒業後もOBとして活動を続けている方がいます。強制はしませんが、続けたい方は歓迎です。' },
    ],
  },
  {
    title: 'イベントについて',
    icon: '🎉',
    items: [
      { q: '子どもを連れて参加できますか？',          a: 'もちろんです！むしろ一緒に来てください。イベントのほとんどは子ども参加前提で企画しています。' },
      { q: 'お酒が飲めないのですが…',               a: '問題ありません。BBQでもノンアルコール飲料は常備しています。' },
      { q: '仕事の都合で参加できなくなったら？',      a: 'イベントページや連絡フォームから早めにご連絡ください。前日・当日キャンセルでも構いません。' },
      { q: '雨が降ったらどうなりますか？',            a: '天候による中止・延期は前日21時までにLINEグループと本サイトでお知らせします。' },
    ],
  },
  {
    title: '個人情報・プライバシー',
    icon: '🔒',
    items: [
      { q: '連絡先情報は外部に漏れませんか？',        a: '会員の連絡先は会員専用エリア内でのみ管理し、外部への共有は一切しません。' },
      { q: '活動写真をSNSに投稿してもいいですか？',   a: '子どもや参加者の顔が写った写真の無断SNS投稿は禁止しています。詳細はプライバシーポリシーをご確認ください。' },
    ],
  },
]

export default function FAQAccordion() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <div className="py-20 max-w-3xl mx-auto px-4">
      {CATEGORIES.map((cat, ci) => (
        <div key={ci} className="mb-12">
          <h2 className="font-black text-xl text-primary mb-4 flex items-center gap-2">
            <span>{cat.icon}</span>{cat.title}
          </h2>
          <div className="space-y-2">
            {cat.items.map((item, ii) => {
              const id = `${ci}-${ii}`
              const isOpen = open === id
              return (
                <div key={ii} className="border border-gray-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : id)}
                    className="w-full flex justify-between items-center px-5 py-4 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-bold text-primary text-sm">{item.q}</span>
                    <span className={`text-accent font-black text-lg transition-transform ${isOpen ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}

      <div className="bg-accent/5 border border-accent/20 rounded-md p-6 text-center">
        <p className="font-black text-primary mb-2">解決しない場合は？</p>
        <p className="text-gray-500 text-sm mb-4">お問合せフォームからお気軽にご質問ください。</p>
        <a href="/contact" className="btn-primary px-8 py-3">お問合せフォーム →</a>
      </div>
    </div>
  )
}
