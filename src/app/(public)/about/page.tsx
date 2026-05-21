import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'おやじの会とは' }

const INFO_ROWS = [
  { label: '団体名',   value: '白山市立松任小学校 おやじの会' },
  { label: '設立',     value: '2022年4月' },
  { label: '活動エリア', value: '白山市立松任小学校 及び 周辺地域' },
  { label: '会員数',   value: '約15名（2025年度）' },
  { label: '会費',     value: '無料（イベント参加費は別途）' },
  { label: '連絡先',   value: '会長 山田 太郎（お問合せフォームよりご連絡ください）' },
]

const POLICIES = [
  { icon: '🤜', title: '強制しない', desc: '役員・係・参加を強制しません。できる人が、できる時に、できる範囲で動く文化を大切にします。' },
  { icon: '🎉', title: '楽しむ',     desc: '子どものためだけでなく、参加した大人自身が楽しめる企画を優先します。笑顔が増えれば全員の得。' },
  { icon: '🌱', title: '続ける',     desc: '長く続けることが地域への貢献につながります。無理なく楽しく、持続可能な運営を目指しています。' },
]

const PROFILES = [
  { type: '会社員（フルタイム）', icon: '💼', desc: '平日の活動は難しいが、休日イベントには積極的に参加。月1〜2回がちょうどいい。' },
  { type: '自営業・フリーランス', icon: '🖥️', desc: '比較的時間が作りやすく、平日の準備作業にも協力できる。運営の中心メンバー。' },
  { type: '単身赴任・多忙な方',  icon: '✈️', desc: '年に数回しか参加できないが、それで十分。在籍しているだけでも組織の力になる。' },
  { type: '地域活動が好きな方', icon: '🏡', desc: 'PTAとの兼務も歓迎。地域とのパイプ役として活躍している方も多い。' },
]

export default function AboutPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">ABOUT</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">おやじの会とは</h1>
          <p className="text-white/70">白山市立松任小学校の父親・男性保護者による任意団体です。</p>
        </div>
      </div>

      {/* Overview */}
      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="section-title">団体概要</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              おやじの会は、白山市立松任小学校の児童の父親・男性保護者を中心とした任意ボランティア団体です。
              子どもたちの豊かな体験と地域とのつながりを大切にしながら、毎年様々な活動を行っています。
            </p>
            <div className="bg-gray-50 rounded-md overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {INFO_ROWS.map((r, i) => (
                    <tr key={i} className="border-b border-gray-200 last:border-0">
                      <th className="bg-primary/5 text-primary font-black px-4 py-3 text-left w-28 text-xs">{r.label}</th>
                      <td className="px-4 py-3 text-gray-700">{r.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-primary text-white rounded-md p-8">
            <h3 className="font-black text-2xl mb-4">設立の想い</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              「子どもの学校行事にもっと関わりたい」という父親たちの声から2022年にスタートしました。
            </p>
            <p className="text-white/80 leading-relaxed mb-4">
              PTAとは別の立場で、男性ならではの体力・スキルを活かした活動ができる場を作りました。
            </p>
            <p className="text-white/80 leading-relaxed">
              「強制なし・楽しく・続ける」の3原則で、無理なく参加できる環境を整えています。
            </p>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="section-title text-center">3つの活動方針</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {POLICIES.map((p, i) => (
              <div key={i} className="card p-8 text-center border-t-4 border-accent">
                <div className="text-5xl mb-4">{p.icon}</div>
                <h3 className="font-black text-xl text-primary mb-3">{p.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Member profiles */}
      <section className="py-20 max-w-5xl mx-auto px-4">
        <h2 className="section-title text-center">こんな方が参加しています</h2>
        <p className="section-subtitle text-center">様々なライフスタイルのお父さんが集まっています</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {PROFILES.map((p, i) => (
            <div key={i} className="card p-6 flex gap-4 items-start">
              <div className="text-3xl flex-shrink-0">{p.icon}</div>
              <div>
                <h3 className="font-black text-primary mb-2">{p.type}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent text-white py-16 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-display font-black text-4xl uppercase mb-4">あなたも仲間になりませんか？</h2>
          <p className="text-white/80 mb-8">まずはイベントに参加するだけでOKです。</p>
          <Link href="/join" className="btn bg-white border-white text-accent hover:bg-gray-100 text-base px-8 py-4">
            参加方法を見る →
          </Link>
        </div>
      </section>
    </div>
  )
}
