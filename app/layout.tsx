import type { Metadata } from 'next'
import '@fontsource-variable/inter'
import 'react-day-picker/style.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Складно — личные сборы в пользу НЖКЦ',
  description: 'Платформа личных благотворительных сборов в пользу Нижегородского женского кризисного центра.',
  icons: '/figma/580d2c437d4d4ec6.svg',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>
}
