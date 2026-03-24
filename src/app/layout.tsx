import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "styles/globals.css"
import { ThemeScript } from "./theme-script"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" data-mode="light" className="h-full">
      <head>
        <ThemeScript />
        <title>:)</title>
      </head>
      <body className="h-full bg-white dark:bg-grey-90 text-ui-fg-base dark:text-ui-fg-subtle transition-colors duration-200">
        <main className="relative min-h-full flex flex-col">{children}</main>
      </body>
    </html>
  )
}
