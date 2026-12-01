import type { Metadata } from 'next'
import './clinic.css'

export const metadata: Metadata = {
  title: 'Clinique dentaire Atlas Demo — Démonstration',
  description: 'Concept fictif de site pour clinique dentaire à Casablanca.',
  robots: { index: false, follow: false },
  openGraph: { title: 'Clinique dentaire Atlas Demo', description: 'Site de démonstration · Contenu fictif.', images: ['/clinic-og.png'] },
}
export default function ClinicLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children }
