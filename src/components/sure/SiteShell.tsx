import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import ThermalProgress from './ThermalProgress';

export default function SiteShell({ children, home = false }: { children: ReactNode; home?: boolean }) {
  return <>
    <Header />
    <main id="main-content" className={`relative min-h-screen bg-mech-navy${home ? '' : ' pt-16 lg:pt-20'}`}>
      {children}
    </main>
    <Footer />
    <ThermalProgress />
  </>;
}
