import type { Metadata } from 'next'

export const metadata: Metadata = { title: '個人情報・写真掲載について' }

const SECTIONS = [
  { title: '収集する個人情報', content: '氏名・お子さんの学年・電話番号・メールアドレス・LINEアカウント。これらは会員間の連絡・イベント運営に使用します。' },
  { title: '個人情報の管理',   content: '収集した個人情報は会員専用エリア内でのみ管理します。会員以外への提供・第三者への販売・譲渡は一切行いません。' },
  { title: '写真・動画のルール', content: '活動中に撮影された写真・動画は参加者から掲載許可を得た上で公開します。お子さんの顔が写った写真については、保護者への確認が原則です。' },
  { title: 'SNSへの投稿',     content: '参加者・保護者の方が個人のSNSに投稿する場合も、写り込んだ他のお子さん・保護者の方への配慮をお願いします。顔がはっきり写った写真の無断投稿はお控えください。' },
  { title: 'クッキー・アクセス解析', content: '本サイトでは現在クッキーによる個人追跡は行っていません。' },
  { title: 'お問合せ',         content: '個人情報の削除・修正をご希望の方はお問合せフォームよりご連絡ください。' },
]

export default function PrivacyPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">PRIVACY</div>
          <h1 className="font-display font-black text-4xl mb-4">個人情報・写真掲載について</h1>
          <p className="text-white/70 text-sm">制定: 2022年4月 / 最終改訂: 2025年4月</p>
        </div>
      </div>

      <section className="py-20 max-w-3xl mx-auto px-4">
        <div className="space-y-8">
          {SECTIONS.map((s, i) => (
            <div key={i}>
              <h2 className="font-black text-lg text-primary mb-3 flex items-center gap-2">
                <span className="font-display text-accent">{String(i + 1).padStart(2, '0')}.</span>
                {s.title}
              </h2>
              <p className="text-gray-600 leading-relaxed pl-10">{s.content}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
