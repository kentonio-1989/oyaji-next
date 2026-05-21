export interface Contact {
  role: string
  name: string
  grade: string
  phone: string
  email: string
  line: string
}

export const CONTACTS_DATA: Contact[] = [
  { role: '会長',   name: '山田 太郎', grade: '5年',   phone: '090-XXXX-0001', email: 'yamada@example.com',   line: 'yamada_oyaji'   },
  { role: '副会長', name: '鈴木 健一', grade: '4年',   phone: '090-XXXX-0002', email: 'suzuki@example.com',   line: 'suzuki_k'       },
  { role: '書記',   name: '鈴木 誠',   grade: '3年',   phone: '090-XXXX-0003', email: 'suzuki2@example.com',  line: 'suzuki_m'       },
  { role: '会計',   name: '田中 浩',   grade: '2年',   phone: '090-XXXX-0004', email: 'tanaka@example.com',   line: 'tanaka_h'       },
  { role: '一般',   name: '中村 浩二', grade: '6年',   phone: '090-XXXX-0005', email: 'nakamura@example.com', line: 'nakamura_k'     },
  { role: '一般',   name: '松本 浩',   grade: '3年',   phone: '090-XXXX-0006', email: 'matsumoto@example.com',line: 'matsumoto_h'    },
  { role: '一般',   name: '佐藤 裕',   grade: '1年',   phone: '090-XXXX-0007', email: 'sato@example.com',     line: 'sato_y'         },
  { role: '一般',   name: '加藤 正',   grade: '5年',   phone: '090-XXXX-0008', email: 'kato@example.com',     line: 'kato_m'         },
  { role: '一般',   name: '伊藤 剛',   grade: '4年',   phone: '090-XXXX-0009', email: 'ito@example.com',      line: 'ito_g'          },
  { role: '一般',   name: '渡辺 誠',   grade: '2年',   phone: '090-XXXX-0010', email: 'watanabe@example.com', line: 'watanabe_m'     },
  { role: '一般',   name: '小林 俊',   grade: '6年',   phone: '090-XXXX-0011', email: 'kobayashi@example.com',line: 'kobayashi_t'    },
  { role: '一般',   name: '高橋 明',   grade: '1年',   phone: '090-XXXX-0012', email: 'takahashi@example.com',line: 'takahashi_a'    },
  { role: '一般',   name: '木村 大',   grade: '3年',   phone: '090-XXXX-0013', email: 'kimura@example.com',   line: 'kimura_d'       },
  { role: '一般',   name: '清水 亮',   grade: '5年',   phone: '090-XXXX-0014', email: 'shimizu@example.com',  line: 'shimizu_r'      },
  { role: '一般',   name: '斎藤 彰',   grade: '2年',   phone: '090-XXXX-0015', email: 'saito@example.com',    line: 'saito_a'        },
]
