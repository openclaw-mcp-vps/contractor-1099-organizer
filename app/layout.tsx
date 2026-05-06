import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Contractor 1099 Organizer — Auto-organize contractor payments for 1099s',
  description: 'Track contractor payments across platforms and auto-generate 1099 forms with proper categorization. Built for small business owners with 5+ contractors.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bf1e9a87-cb0b-4870-8512-47fbaf27a8d1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
