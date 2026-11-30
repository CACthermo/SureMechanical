import HeatingCooling from '@/components/sure/HeatingCooling';
import FieldInstallation from '@/components/sure/FieldInstallation';
import PartnerProof from '@/components/sure/PartnerProof';
import SiteShell from '@/components/sure/SiteShell';
import HomeOverview from '@/components/sure/HomeOverview';
import ContactCallout from '@/components/sure/ContactCallout';
import LegacySectionLinks from '@/components/sure/LegacySectionLinks';

export default function Home() {
  return <SiteShell home>
    <LegacySectionLinks />
    <HeatingCooling />
    <FieldInstallation />
    <HomeOverview />
    <PartnerProof />
    <ContactCallout />
  </SiteShell>;
}
