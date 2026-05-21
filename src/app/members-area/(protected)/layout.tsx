import MembersGuard from '@/components/MembersGuard'
import MembersSidebar from '@/components/MembersSidebar'
import MembersTopBar from '@/components/MembersTopBar'

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <MembersGuard>
      <MembersTopBar />
      <div className="max-w-6xl mx-auto px-4 pt-20 pb-16 flex gap-6 min-h-screen">
        <MembersSidebar />
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </MembersGuard>
  )
}
