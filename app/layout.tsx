import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptSplit — A/B Test AI Prompts with Statistical Significance',
  description: 'Split traffic between prompt versions, track conversion metrics, calculate statistical significance, and auto-select winners. Built for AI product managers and prompt engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="aea8a950-6aa9-4875-b136-7fddc36a39c2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
