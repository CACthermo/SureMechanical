import type { Metadata } from 'next';
import SiteShell from '@/components/sure/SiteShell';
import PageIntro from '@/components/sure/PageIntro';
import Engineering from '@/components/sure/Engineering';
import FieldInstallation from '@/components/sure/FieldInstallation';
import ServiceDepartment from '@/components/sure/ServiceDepartment';
import ContactCallout from '@/components/sure/ContactCallout';

export const metadata: Metadata = { title: 'Services | SURE Mechanical', description: 'Commercial HVAC equipment service, engineering, ductwork and piping. From design through installation.' };
export default function ServicesPage() {
  return <SiteShell>
    <PageIntro title="Services" links={[{ label: 'Engineering & Planning', href: '#engineering' }, { label: 'From Design to the Field', href: '#installation' }, { label: 'Equipment Service', href: '#service' }]} />
    <Engineering /><FieldInstallation /><ServiceDepartment /><ContactCallout />
  </SiteShell>;
}
