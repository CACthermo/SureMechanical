import type { Metadata } from 'next';
import SiteShell from '@/components/sure/SiteShell';
import PageIntro from '@/components/sure/PageIntro';
import CompanyStory from '@/components/sure/CompanyStory';
import SureFoundationTimeline from '@/components/sure/SureFoundationTimeline';
import SafetyWorkforce from '@/components/sure/SafetyWorkforce';
import ContactCallout from '@/components/sure/ContactCallout';
export const metadata: Metadata = { title: 'Our Story | SURE Mechanical', description: 'About SURE Mechanical, our core values, company timeline, and people and safety.' };
export default function OurStoryPage() {
  return <SiteShell>
    <PageIntro title="Our Story" links={[{ label: 'About SURE Mechanical', href: '#our-story' }, { label: 'Company timeline', href: '#sure-system' }, { label: 'People & Safety', href: '#safety' }]} />
    <CompanyStory /><SureFoundationTimeline /><SafetyWorkforce /><ContactCallout />
  </SiteShell>;
}
