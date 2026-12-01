import Link from 'next/link';

export default function ContactCallout() {
  return <section className="border-t border-seam-line bg-steel-blue/35 px-5 py-14 sm:px-8 lg:py-20" aria-labelledby="contact-callout-title">
    <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8">
      <div><p className="eyebrow">Get in touch</p><h2 id="contact-callout-title" className="section-title mt-3">Contact SURE Mechanical</h2></div>
      <div className="flex flex-wrap gap-3"><Link href="/contact/#project-form" className="photo-chapter-action !mt-0">Start a Project</Link><Link href="/contact/" className="page-jump">General Contact<span aria-hidden="true">↗</span></Link></div>
    </div>
  </section>;
}
