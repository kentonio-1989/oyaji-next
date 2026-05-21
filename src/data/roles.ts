export interface Role {
  task: string
  person: string
}

export interface EventRoles {
  event: string
  roles: Role[]
}

export const ROLES_DATA: EventRoles[] = [
  {
    event: '川遊び＆BBQ（2025年8月予定）',
    roles: [
      { task: '全体統括・司会',       person: '山田 太郎（会長）' },
      { task: '受付・名簿管理',       person: '鈴木 誠（書記）' },
      { task: '会計・徴収',           person: '田中 浩（会計）' },
      { task: '川遊び安全監視（A）',  person: '松本 浩' },
      { task: '川遊び安全監視（B）',  person: '伊藤 剛' },
      { task: 'BBQ火起こし・管理',    person: '小林 俊 / 高橋 明' },
      { task: '食材準備・配膳',       person: '加藤 正 / 佐藤 裕' },
      { task: '片付け・ゴミ管理',     person: '渡辺 誠 / 木村 大' },
      { task: '写真撮影',             person: '清水 亮' },
      { task: '救急担当',             person: '松本 浩（救急セット持参）' },
    ],
  },
  {
    event: '運動会サポート（2025年5月済）',
    roles: [
      { task: '前日設営リーダー',     person: '鈴木 健一（副会長）' },
      { task: 'テント設営チーム',     person: '山田 / 田中 / 加藤 / 佐藤 / 伊藤' },
      { task: '当日 駐車場誘導',      person: '渡辺 誠 / 斎藤 彰' },
      { task: '競技補助・得点掲示',   person: '松本 / 小林 / 木村 / 清水' },
      { task: '後片付けリーダー',     person: '中村 浩二' },
    ],
  },
  {
    event: '除草作業（2025年7月済）',
    roles: [
      { task: '草刈り機担当（A）',    person: '山田 太郎' },
      { task: '草刈り機担当（B）',    person: '中村 浩二' },
      { task: '刈払機担当',           person: '鈴木 健一 / 松本 浩' },
      { task: '草集め・袋詰め',       person: 'その他全員' },
      { task: '飲料・休憩管理',       person: '鈴木 誠（書記）' },
    ],
  },
]
