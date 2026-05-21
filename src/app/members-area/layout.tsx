// Pass-through: login is unguarded; protected pages live in (protected)/
export default function MembersAreaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
