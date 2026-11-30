import Link from 'next/link';
import Image from 'next/image';
import { PROJECTS } from '@/lib/projects';
import { assetPath } from '@/lib/asset-path';
import SectionReveal from './SectionReveal';
import TextReveal from './TextReveal';

export default function HomeOverview() {
  const featured = PROJECTS.filter(project => project.photos.length > 0).slice(0, 3);
  return <>
    <section className="home-overview px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="home-services-title">
      <SectionReveal>
        <div className="mx-auto max-w-[1200px] grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div><p className="eyebrow">Services</p><h2 id="home-services-title" className="section-title mt-4"><TextReveal>Commercial heating, cooling and ventilation.</TextReveal></h2></div>
          <div className="home-route-list">
            <Link href="/services/#engineering"><span>Engineering &amp; Planning</span><span aria-hidden="true">↗</span></Link>
            <Link href="/services/#service"><span>Commercial Equipment Service Department</span><span aria-hidden="true">↗</span></Link>
            <Link href="/services/#installation"><span>From Design to the Field</span><span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </SectionReveal>
    </section>
    <section className="border-y border-seam-line bg-steel-blue/40 px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="home-work-title">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8"><div><p className="eyebrow">Our work</p><h2 id="home-work-title" className="section-title mt-4"><TextReveal>See Our Work!</TextReveal></h2></div><Link className="page-jump" href="/projects/">View all projects<span aria-hidden="true">↗</span></Link></div>
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map(project => <Link href={`/projects/#project-${project.id}`} key={project.id} className="home-project group border border-seam-line bg-mech-navy">
            <div className="relative aspect-[4/3] overflow-hidden"><Image src={project.photos[0].src} alt={project.photos[0].alt} fill sizes="(max-width: 767px) 100vw, 400px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none" /></div>
            <h3 className="p-5 text-lg font-semibold">{project.title}<span aria-hidden="true" className="float-right text-cool-teal">↗</span></h3>
          </Link>)}
        </div>
      </div>
    </section>
    <section className="px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="home-story-title">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 md:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="brand-plate px-6 py-12"><Image src={assetPath('/brand/SURE_Mechanical_trimmed.png')} alt="SURE Mechanical" width={390} height={130} className="mx-auto h-auto max-w-full" /></div>
        <div><p className="eyebrow">About SURE Mechanical</p><h2 id="home-story-title" className="section-title mt-4"><TextReveal>Our Story</TextReveal></h2><p className="mt-5 max-w-xl text-galv-silver">SURE Mechanical is committed to creating an experienced, inclusive, and diverse workforce.</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/our-story/" className="page-jump">Our Story<span aria-hidden="true">↗</span></Link><Link href="/our-story/#sure-system" className="page-jump">Company timeline<span aria-hidden="true">↗</span></Link></div></div>
      </div>
    </section>
  </>;
}
