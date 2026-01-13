import "./globals.css"

export const metadata = {
  title: "Bank Asset Management System",
  description: "Inventory & Asset Management for Banking",
    generator: 'v0.app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
