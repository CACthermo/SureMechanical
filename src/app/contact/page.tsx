import type { Metadata } from 'next';
import SiteShell from '@/components/sure/SiteShell';
import FinalCTA from '@/components/sure/FinalCTA';
export const metadata: Metadata = { title: 'Contact | SURE Mechanical', description: 'Contact SURE Mechanical about mechanical services, upcoming projects, bid invitations or career opportunities.' };
export default function ContactPage() {
  return <SiteShell><FinalCTA asPage /></SiteShell>;
}
