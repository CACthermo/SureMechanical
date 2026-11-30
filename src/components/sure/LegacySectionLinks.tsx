'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const destinations: Record<string, string> = {
  '#service': '/services/#service', '#engineering': '/services/#engineering',
  '#projects': '/projects/#projects', '#our-story': '/our-story/#our-story',
  '#sure-system': '/our-story/#sure-system', '#safety': '/our-story/#safety',
  '#cta': '/contact/#cta', '#contact-form': '/contact/#contact-form',
  '#project-form': '/contact/#project-form', '#hr-form': '/contact/#hr-form',
};

export default function LegacySectionLinks() {
  const router = useRouter();
  useEffect(() => {
    const route = () => {
      const destination = destinations[window.location.hash];
      if (destination) router.replace(destination);
    };
    route(); window.addEventListener('hashchange', route);
    return () => window.removeEventListener('hashchange', route);
  }, [router]);
  return null;
}
