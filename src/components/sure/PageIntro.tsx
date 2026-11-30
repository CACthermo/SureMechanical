import Link from 'next/link';
import TextReveal from './TextReveal';

export default function PageIntro({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return <header className="page-intro blueprint-grid border-b border-seam-line px-5 py-12 sm:px-8 lg:py-20">
    <div className="mx-auto max-w-[1200px]">
      <p className="eyebrow">SURE Mechanical</p>
      <h1 className="section-title mt-4"><TextReveal>{title}</TextReveal></h1>
      <nav aria-label={`${title} sections`} className="mt-7 flex flex-wrap gap-3">
        {links.map(link => <Link key={link.href} href={link.href} className="page-jump">{link.label}<span aria-hidden="true">↓</span></Link>)}
      </nav>
    </div>
  </header>;
}
