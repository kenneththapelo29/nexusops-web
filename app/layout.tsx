import type { Metadata } from "next"
import "./globals.css"
import { StackProvider, StackTheme } from "@stackframe/stack"
import { stackServerApp } from "@/stack"

export const metadata: Metadata = {
  title: { default: "NexusOps", template: "%s | NexusOps" },
  description: "AI-Powered Revenue Operations Platform",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <StackProvider app={stackServerApp}>
          <StackTheme>{children}</StackTheme>
        </StackProvider>
      </body>
    </html>
  )
}
