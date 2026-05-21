const COMMON_CHECKLIST = [
  '開催2週間前：学校に施設使用申請書を提出（教頭先生宛）',
  '開催2週間前：参加者募集のお知らせを配布・LINE送信',
  '開催1週間前：参加者名簿を作成・役割分担を確定',
  '開催1週間前：備品・消耗品の在庫確認（会計・備品リスト参照）',
  '開催前日：天気予報確認・中止判断フローを共有',
  '当日朝：集合・解散・緊急連絡先を参加者全員に周知',
]

const CANCEL_TABLE = [
  { condition: '大雨警報・雷注意報発令',         action: '中止',           color: 'text-emergency' },
  { condition: '前日夜〜当日朝 強雨（川遊び）', action: '中止（水位確認）', color: 'text-emergency' },
  { condition: '曇り・小雨（屋外清掃系）',       action: '原則実施、現地判断', color: 'text-secondary' },
  { condition: '猛暑（WBGT 31以上）',           action: '短縮・日陰確保して実施', color: 'text-accent' },
]

const EMERGENCY_STEPS = [
  '現場確認・負傷者の安全確保（動かさない判断も含む）',
  '重篤な場合は即119（住所：松任○○ — 事前に確認）',
  '保護者・学校（教頭先生）に連絡（関係各所連絡先参照）',
  '会長（山田）に報告（状況・対応内容を記録する）',
  '事後：インシデントレポートを作成（書記が担当、次回会議で共有）',
]

function SectionTitle({ num, title, emergency = false }: { num: string; title: string; emergency?: boolean }) {
  return (
    <h2 className={`font-black text-sm px-4 py-3 border-l-4 rounded-r-sm mb-5 ${
      emergency
        ? 'text-white bg-emergency border-emergency/50'
        : 'text-members bg-members-light border-members-accent'
    }`}>
      {num}. {title}
    </h2>
  )
}

export default function ManualPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">📖</span>
        <h1 className="font-black text-2xl text-members">運営マニュアル</h1>
      </div>
      <p className="text-gray-500 text-sm mb-8">イベント運営の手順・注意事項。初めて担当する方は必ずご確認ください。</p>

      {/* TOC */}
      <div className="bg-members-light rounded-md p-5 mb-10">
        <p className="font-black text-members text-sm mb-3">目次</p>
        <ol className="text-sm text-gray-600 space-y-1 list-decimal pl-5">
          {['共通事項（全イベント）', '川遊び＆BBQマニュアル', '運動会サポートマニュアル', '焼き芋イベントマニュアル', '雪かきイベントマニュアル', '緊急時対応フロー'].map((t, i) => (
            <li key={i} className="text-members-accent">{t}</li>
          ))}
        </ol>
      </div>

      {/* Section 1 */}
      <section className="mb-10">
        <SectionTitle num="1" title="共通事項（全イベント）" />
        <h3 className="font-black text-primary text-sm mb-3">事前準備チェックリスト</h3>
        <div className="border border-gray-200 rounded-md p-4 mb-5 space-y-2">
          {COMMON_CHECKLIST.map((item, i) => (
            <label key={i} className="flex items-start gap-3 text-sm cursor-pointer">
              <input type="checkbox" className="mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{item}</span>
            </label>
          ))}
        </div>

        <h3 className="font-black text-primary text-sm mb-3">中止・延期判断基準</h3>
        <div className="overflow-x-auto mb-5">
          <table className="data-table">
            <thead><tr><th>天候・状況</th><th>対応</th></tr></thead>
            <tbody>
              {CANCEL_TABLE.map((r, i) => (
                <tr key={i}>
                  <td>{r.condition}</td>
                  <td className={`font-black ${r.color}`}>{r.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-400">中止決定は原則イベント前日21時までに。LINEグループで全員に通知すること。</p>
      </section>

      {/* Section 2 - BBQ */}
      <section className="mb-10">
        <SectionTitle num="2" title="川遊び＆BBQマニュアル" />
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="border border-gray-200 rounded-md p-4">
            <p className="font-black text-primary text-sm mb-3">当日タイムスケジュール（例）</p>
            {[['8:30','役員集合・現場確認'],['9:00','参加者受付開始'],['9:30','開会式・注意事項説明'],['9:45','川遊びスタート'],['11:00','BBQ着火・準備'],['11:30','昼食・BBQ'],['13:00','後片付け開始'],['14:00','解散']].map(([t, e], i) => (
              <div key={i} className="flex gap-3 text-sm py-1 border-b border-gray-100 last:border-0">
                <span className="font-black text-accent w-12 flex-shrink-0">{t}</span>
                <span className="text-gray-600">{e}</span>
              </div>
            ))}
          </div>
          <div className="border border-gray-200 rounded-md p-4">
            <p className="font-black text-primary text-sm mb-3">安全管理ポイント</p>
            <ul className="text-sm text-gray-600 space-y-2 list-disc pl-4">
              <li>監視役を<strong className="text-emergency">最低2名</strong>川沿いに配置</li>
              <li>ライフジャケット着用を子どもに徹底</li>
              <li>水深が膝以上の場所には子どもだけで入らせない</li>
              <li>救急セット（松本さん預かり）を必ず現場に持参</li>
              <li>最寄り病院：白山市民病院（車で約15分）</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3-5 (abbreviated) */}
      <section className="mb-10">
        <SectionTitle num="3" title="運動会サポートマニュアル" />
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>時間帯</th><th>担当業務</th><th>人数目安</th></tr></thead>
            <tbody>
              {[['前日準備（15:00〜）','テント設営・グラウンド整備','8名以上'],['当日朝（7:00〜）','駐車場誘導・受付補助','4名'],['競技中','競技補助・得点掲示・放送補助','6名'],['後片付け','テント撤収・グラウンド清掃','8名以上']].map(([t,w,n],i) => (
                <tr key={i}><td>{t}</td><td>{w}</td><td>{n}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <SectionTitle num="4" title="焼き芋イベントマニュアル" />
        <div className="grid sm:grid-cols-2 gap-4">
          {[['準備事項', ['○○農園（小林さん紹介）へサツマイモ注文（1ヶ月前）','目安：参加者1人あたり1〜2本（200g前後）','落ち葉・薪は事前に学校周辺で収集','焚き火台の場所を確保','バケツ（消火用水）を必ず準備']],['焼き方のポイント', ['芋は濡らした新聞紙→アルミホイルで包む','火力はおき火（熾火）になってから投入','目安：40〜60分','子どもが火に近づきすぎないよう大人が囲む','終了後は完全消火を必ず確認']]].map(([title, items], i) => (
            <div key={i} className="border border-gray-200 rounded-md p-4">
              <p className="font-black text-primary text-sm mb-2">{title}</p>
              <ul className="text-sm text-gray-600 space-y-1.5 list-disc pl-4">{(items as string[]).map((item, j) => <li key={j}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <SectionTitle num="5" title="雪かきイベントマニュアル" />
        <div className="border border-gray-200 rounded-md p-4">
          <p className="font-black text-primary text-sm mb-2">対応エリア（優先順）</p>
          <ol className="text-sm text-gray-600 space-y-1.5 list-decimal pl-5">
            {['正門〜玄関前の歩道（登校路・最優先）','駐輪場・自転車通路','グラウンド出入口','余力があれば：近隣の一人暮らしの方の玄関先'].map((s, i) => <li key={i}>{s}</li>)}
          </ol>
        </div>
      </section>

      {/* Section 6 - Emergency */}
      <section className="mb-6">
        <SectionTitle num="6" title="緊急時対応フロー" emergency />
        <div className="bg-emergency-bg border-2 border-emergency rounded-md p-5">
          <p className="font-black text-emergency mb-4 text-sm">⚠️ 怪我・事故発生時</p>
          <div className="space-y-3">
            {EMERGENCY_STEPS.map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-emergency text-white font-black text-xs flex items-center justify-center flex-shrink-0">{i + 1}</div>
                <p className="text-sm text-gray-700 pt-0.5">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <p className="text-center text-gray-400 text-xs">マニュアルへの追記・修正は書記（鈴木）にご連絡ください。</p>
    </div>
  )
}
