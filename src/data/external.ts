export interface ExternalContact {
  name: string
  phone: string
  note: string
}

export interface ExternalCategory {
  category: string
  icon: string
  contacts: ExternalContact[]
}

export const EXTERNAL_DATA: ExternalCategory[] = [
  {
    category: '学校',
    icon: '🏫',
    contacts: [
      { name: '白山市立松任小学校 事務室', phone: '076-275-XXXX', note: '平日8:00〜17:00' },
      { name: '校長先生（○○ 先生）',       phone: '076-275-XXXX', note: '緊急時は事務室経由' },
      { name: '教頭先生（○○ 先生）',       phone: '076-275-XXXX', note: 'PTA・おやじの会の窓口' },
    ],
  },
  {
    category: 'PTA',
    icon: '👨‍👩‍👧‍👦',
    contacts: [
      { name: 'PTA会長（○○ さん）',   phone: '090-XXXX-XXXX', note: '行事協力の調整窓口' },
      { name: 'PTA副会長（○○ さん）', phone: '090-XXXX-XXXX', note: '—' },
    ],
  },
  {
    category: '白山市・教育委員会',
    icon: '🏛️',
    contacts: [
      { name: '白山市教育委員会',   phone: '076-274-XXXX', note: '平日8:30〜17:15' },
      { name: '白山市子育て支援課', phone: '076-274-XXXX', note: '補助金申請窓口' },
    ],
  },
  {
    category: '緊急・安全',
    icon: '🚨',
    contacts: [
      { name: '警察（白山警察署）', phone: '076-275-0110', note: '緊急は110' },
      { name: '消防・救急',         phone: '119',           note: '緊急のみ' },
      { name: '白山市民病院',       phone: '076-276-XXXX', note: '川遊びイベント時の近隣病院' },
    ],
  },
  {
    category: '協力業者・農家',
    icon: '🤝',
    contacts: [
      { name: '○○農園（焼き芋芋提供）', phone: '076-XXX-XXXX', note: '10月イベント用サツマイモ 小林さん紹介' },
      { name: '△△設備（ペンキ・資材）', phone: '076-XXX-XXXX', note: '資材卸価格で対応いただいています' },
    ],
  },
]
