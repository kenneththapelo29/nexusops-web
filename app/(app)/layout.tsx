import { stackServerApp } from "@/stack"

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await stackServerApp.getUser({ or: "redirect" })
  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      <nav className="h-14 border-b border-[hsl(var(--border))] bg-[hsl(var(--card))] flex items-center px-6">
        <span className="font-display text-base text-[hsl(var(--foreground))]">NexusOps</span>
        <div className="ml-8 flex items-center gap-4 text-sm">
          {[["Dashboard","/dashboard"],["Leads","/leads"],["Workflows","/workflows"],["Reports","/reports"],["Settings","/settings"]].map(([label, href]) => (
            <a key={href} href={href} className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">
              {label}
            </a>
          ))}
        </div>
      </nav>
      <main className="p-6">{children}</main>
    </div>
  )
}
