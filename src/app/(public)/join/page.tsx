import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: '参加・入会 / 初めての方へ' }

const MESSAGES = [
  { num: '01', title: 'できる人が、できる時に参加する会', desc: '毎月参加必須ではありません。仕事や家庭の都合を最優先に。できる時に声をかけてください。' },
  { num: '02', title: '毎回参加できなくても大丈夫',        desc: '年に1回しか参加できなかった年もあります。それでも仲間です。無理なく続けることが大切。' },
  { num: '03', title: 'まずはイベントだけでも歓迎',         desc: '「入会」という言葉にプレッシャーを感じなくてOK。気に入ったイベントに参加するところから始めましょう。' },
]

const GOALS = [
  { icon: '👦', title: '子どもたちの体験を豊富に',     desc: '川遊び・焼き芋・雪かき。大人が一緒に楽しむことで子どもたちの記憶に残る体験を。' },
  { icon: '🤝', title: 'お父さん同士のつながりを',     desc: '普段なかなか話せない他の子の父親とも知り合えます。緊急時に顔見知りがいると心強い。' },
  { icon: '🏫', title: '学校・地域とのパイプに',       desc: '学校の先生や地域の方々と連携し、子どもたちにとって安全・安心な環境づくりに貢献。' },
  { icon: '😄', title: '父親自身が楽しむ',             desc: '子どものためだけじゃない。炭火BBQや川遊びは大人も本気で楽しんでいます（笑）' },
]

const STEPS = [
  { step: 'STEP 1', title: 'イベント情報をチェック', desc: 'このサイトやLINEグループで次のイベントを確認。気になるものを見つけてください。', link: '/events', linkLabel: 'イベント情報はこちら' },
  { step: 'STEP 2', title: 'とりあえず参加してみる', desc: '「行ってみたい」と思ったら連絡フォームかLINEで「参加します！」と一言だけ。それだけでOK。', link: '/contact', linkLabel: '参加申込フォーム' },
  { step: 'STEP 3', title: '気が向いたら登録する',   desc: '「また来たい」と思ったら正式な会員登録をお願いします。年会費は無料。', link: null, linkLabel: null },
]

const FAQS = [
  { q: '会費はかかりますか？', a: '年会費は無料です。イベントによって材料費・参加費（数百円〜）がかかることがありますが、それ以外は不要です。' },
  { q: '子どもを連れて行ってもいいですか？', a: 'もちろん！むしろ一緒に来てください。イベントのほとんどは子ども参加前提で企画しています。' },
  { q: 'お酒が飲めないのですが…', a: '全然問題ありません。BBQでもノンアルクーラーは常備しています。飲む・飲まないより参加することが大事です。' },
  { q: '転入したばかりで知り合いがいません', a: 'それこそ来てください！おやじの会に来た目的の一つが「知り合いを作るため」という人も多いです。' },
]

export default function JoinPage() {
  return (
    <div className="pt-16">
      {/* Page hero */}
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">初めての方へ</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">JOIN US</h1>
          <p className="text-white/70 text-lg">参加のハードルは、できる限り低くしています。</p>
        </div>
      </div>

      {/* Messages */}
      <section className="py-20 max-w-4xl mx-auto px-4">
        <div className="grid gap-8">
          {MESSAGES.map((m, i) => (
            <div key={i} className="flex gap-6 items-start">
              <div className="font-display font-black text-6xl text-accent/20 flex-shrink-0 leading-none">{m.num}</div>
              <div className="pt-2">
                <h2 className="font-black text-2xl text-primary mb-3">{m.title}</h2>
                <p className="text-gray-600 leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Goals */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-title text-center">おやじの会でできること</h2>
          <p className="section-subtitle text-center">4つのゴール</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GOALS.map((g, i) => (
              <div key={i} className="card p-6 text-center">
                <div className="text-4xl mb-3">{g.icon}</div>
                <h3 className="font-black text-base text-primary mb-2">{g.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 max-w-4xl mx-auto px-4">
        <h2 className="section-title text-center">参加の3ステップ</h2>
        <p className="section-subtitle text-center">難しいことは何もありません</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {STEPS.map((s, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 rounded-full bg-accent text-white font-display font-black text-lg flex items-center justify-center mx-auto mb-4">
                {i + 1}
              </div>
              <div className="badge badge-orange mb-2 text-xs">{s.step}</div>
              <h3 className="font-black text-lg text-primary mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-3">{s.desc}</p>
              {s.link && (
                <Link href={s.link} className="text-accent text-sm font-bold hover:underline">{s.linkLabel} →</Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display font-black text-4xl text-white uppercase mb-10 text-center">よくある質問</h2>
          <div className="space-y-4">
            {FAQS.map((f, i) => (
              <div key={i} className="bg-white/10 rounded-md p-5">
                <p className="font-black text-accent2 mb-2">Q. {f.q}</p>
                <p className="text-white/80 text-sm leading-relaxed">A. {f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-black text-3xl text-primary mb-4">まず気軽に連絡してみてください</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">「参加したい」「もっと詳しく聞きたい」それだけでOKです。</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-base px-8 py-4">お問合せ・参加申込 →</Link>
            <Link href="/events"  className="btn-outline text-base px-8 py-4">イベント情報を見る</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
