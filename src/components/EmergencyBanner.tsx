'use client'
import { useState } from 'react'

const ACTIVE   = false
const MESSAGE  = '【重要】8月9日 川遊びBBQは予定通り開催します。'
const EXPIRES  = '2025-08-09'

export default function EmergencyBanner() {
  const [dismissed, setDismissed] = useState(false)

  if (!ACTIVE || dismissed || new Date() > new Date(EXPIRES)) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] bg-emergency text-white px-4 py-2 flex items-center justify-between gap-4 shadow-md">
      <p className="text-sm font-bold flex-1">🚨 {MESSAGE}</p>
      <button onClick={() => setDismissed(true)} className="text-white/70 hover:text-white text-lg leading-none flex-shrink-0">×</button>
    </div>
  )
}
