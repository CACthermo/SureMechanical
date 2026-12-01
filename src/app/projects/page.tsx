import type { Metadata } from 'next';
import SiteShell from '@/components/sure/SiteShell';
import Projects from '@/components/sure/Projects';
import ContactCallout from '@/components/sure/ContactCallout';
export const metadata: Metadata = { title: 'Projects | SURE Mechanical', description: 'Browse SURE Mechanical project photos or find a job by name or customer.' };
export default function ProjectsPage() {
  return <SiteShell><Projects asPage /><ContactCallout /></SiteShell>;
}
