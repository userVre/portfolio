import type { Metadata } from 'next'
import './riad.css'

export const metadata: Metadata = {
  title: 'Riad Demo Safran — Guesthouse concept',
  description: 'A fictional guesthouse website concept set in Marrakech.',
  robots: { index: false, follow: false },
  openGraph: { title: 'Riad Demo Safran', description: 'Fictional guesthouse website concept · Demo.', images: ['/riad-og.png'] },
}
export default function RiadLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children }
