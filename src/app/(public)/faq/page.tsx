import type { Metadata } from 'next'
import FAQAccordion from './FAQAccordion'

export const metadata: Metadata = { title: 'よくある質問' }

export default function FAQPage() {
  return (
    <div className="pt-16">
      <div className="bg-primary text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="badge badge-orange mb-4">FAQ</div>
          <h1 className="font-display font-black text-5xl uppercase mb-4">よくある質問</h1>
          <p className="text-white/70">参加を迷っている方のご質問にお答えします。</p>
        </div>
      </div>
      <FAQAccordion />
    </div>
  )
}
