import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'お問合せ' }

export default function ContactPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">CONTACT</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">お問合せ</h1>
          <p className="text-white/70">参加申込・ご質問はこちらからお気軽にどうぞ。</p>
        </div>
      </div>

      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-10">
          {/* Form */}
          <div className="md:col-span-3">
            <h2 className="font-black text-xl text-primary mb-6">お問合せフォーム</h2>
            <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className="space-y-5">
              <div>
                <label className="block text-sm font-black text-primary mb-2">お名前 *</label>
                <input type="text" name="name" required placeholder="山田 太郎"
                  className="w-full border-2 border-gray-200 rounded-sm px-4 py-3 text-sm focus:border-accent focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-black text-primary mb-2">メールアドレス *</label>
                <input type="email" name="email" required placeholder="example@mail.com"
                  className="w-full border-2 border-gray-200 rounded-sm px-4 py-3 text-sm focus:border-accent focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-black text-primary mb-2">お問合せ種別</label>
                <select name="type" className="w-full border-2 border-gray-200 rounded-sm px-4 py-3 text-sm focus:border-accent focus:outline-none">
                  <option value="join">イベント参加申込</option>
                  <option value="membership">入会について</option>
                  <option value="question">活動についての質問</option>
                  <option value="other">その他</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-black text-primary mb-2">お子さんの学年（任意）</label>
                <select name="grade" className="w-full border-2 border-gray-200 rounded-sm px-4 py-3 text-sm focus:border-accent focus:outline-none">
                  <option value="">選択してください</option>
                  {['1年生', '2年生', '3年生', '4年生', '5年生', '6年生', '複数学年'].map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-black text-primary mb-2">メッセージ *</label>
                <textarea name="message" required rows={5} placeholder="お気軽にご連絡ください。"
                  className="w-full border-2 border-gray-200 rounded-sm px-4 py-3 text-sm focus:border-accent focus:outline-none resize-none" />
              </div>
              <button type="submit" className="btn-primary w-full py-4 text-base">送信する →</button>
            </form>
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
