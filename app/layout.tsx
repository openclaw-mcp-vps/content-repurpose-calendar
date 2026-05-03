import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Content Repurpose Calendar – Auto-schedule content across platforms",
  description: "Takes one piece of content and automatically reformats and schedules it across Twitter, LinkedIn, and Instagram."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a798e840-b789-4081-90c0-e9bd40ea725d"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
