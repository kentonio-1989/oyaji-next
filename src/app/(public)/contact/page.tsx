import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'お問合せ' }

export default function ContactPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">CONTACT</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">お問合せ</h1>
          <p className="text-yellow-300 font-bold text-sm tracking-widest uppercase">🚧 作成中</p>
          <p className="text-white/70">参加申込・ご質問はこちらからお気軽にどうぞ。</p>
        </div>
      </div>

      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-10">
          {/* Form */}
          <div className="md:col-span-3">
            <h2 className="font-black text-xl text-primary mb-4">お問合せフォーム</h2>
            <div className="bg-yellow-50 border-2 border-yellow-400 rounded-sm px-5 py-4 mb-6 flex items-start gap-3">
              <span className="text-yellow-500 text-xl leading-none mt-0.5">🚧</span>
              <div>
                <p className="font-black text-yellow-700 text-sm">工事中・現在ご利用いただけません</p>
                <p className="text-yellow-600 text-xs mt-1">お問合せフォームは現在準備中です。LINEオープンチャットまたは右記の方法でご連絡ください。</p>
              </div>
            </div>
            <fieldset disabled className="space-y-5 opacity-40 pointer-events-none select-none">
              <div>
                <label className="block text-sm font-black text-primary mb-2">お名前 *</label>
                <input type="text" name="name" placeholder="山田 太郎"
                  className="w-full border-2 border-gray-200 rounded-sm px-4 py-3 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-black text-primary mb-2">メールアドレス *</label>
                <input type="email" name="email" placeholder="example@mail.com"
                  className="w-full border-2 border-gray-200 rounded-sm px-4 py-3 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-black text-primary mb-2">お問合せ種別</label>
                <select name="type" className="w-full border-2 border-gray-200 rounded-sm px-4 py-3 text-sm">
                  <option value="join">イベント参加申込</option>
                  <option value="membership">入会について</option>
                  <option value="question">活動についての質問</option>
                  <option value="other">その他</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-black text-primary mb-2">お子さんの学年（任意）</label>
                <select name="grade" className="w-full border-2 border-gray-200 rounded-sm px-4 py-3 text-sm">
                  <option value="">選択してください</option>
                  {['1年生', '2年生', '3年生', '4年生', '5年生', '6年生', '複数学年'].map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-black text-primary mb-2">メッセージ *</label>
                <textarea name="message" rows={5} placeholder="お気軽にご連絡ください。"
                  className="w-full border-2 border-gray-200 rounded-sm px-4 py-3 text-sm resize-none" />
              </div>
              <button type="button" className="btn-primary w-full py-4 text-base cursor-not-allowed">送信する →</button>
            </fieldset>
          </div>

          {/* Side info */}
          <div className="md:col-span-2 space-y-4">
            <div className="card p-5">
              <h3 className="font-black text-primary mb-3">📱 LINEで連絡</h3>
              <p className="text-sm text-gray-600 leading-relaxed">LINEオープンチャット「おやじの会 松任小」に参加してください。最も早くご回答できます。</p>
            </div>
            <div className="card p-5">
              <h3 className="font-black text-primary mb-3">⏰ 返信について</h3>
              <p className="text-sm text-gray-600 leading-relaxed">メールは通常3日以内にご返信します。急ぎの場合はLINEをご利用ください。</p>
            </div>
            <div className="card p-5 border-l-4 border-emergency">
              <h3 className="font-black text-emergency mb-3">🚨 緊急連絡</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-2">イベント当日の緊急連絡は：</p>
              <a href="/emergency" className="text-accent font-bold text-sm hover:underline">緊急連絡ページ →</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
