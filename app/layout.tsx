import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'GROOTT STUDIOS | Digital experiences', description: 'Web, application, data and engineering solutions from Groott Studios.' };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }
