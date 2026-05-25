const projects = [
  {
    id: 1,
    title: 'ATISAMANI',
    tag: 'BRANDING / E-COMMERCE',
    span: 'md:col-span-8',
    aspect: 'aspect-video',
    offset: '',
    src: '/atisamani.jpg',
    href: 'https://www.atisamani.com/',
  },
  {
    id: 2,
    title: 'pulse&cos',
    tag: 'BRANDING / E-COMMERCE',
    span: 'md:col-span-4',
    aspect: 'aspect-[3/4]',
    offset: 'mt-12 md:mt-48',
    src: '/pulsecos.png',
    href: 'https://pulsecos.com/',
  },
  {
    id: 3,
    title: 'art-science',
    tag: 'BRANDING / E-COMMERCE',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/5]',
    offset: '-mt-12 md:-mt-24',
    src: '/art-science.png',
    href: 'https://art-science.shop/',
  },
]

const sideBySide = [
  {
    id: 4,
    title: 'DRAFT LAND',
    offset: '',
    src: '/draft-land.png',
    href: 'https://comfy-tanuki-cdd396.netlify.app/',
  },
  {
    id: 5,
    title: '食農教育平台',
    offset: 'mt-12 md:mt-24',
    src: '/food-edu.png',
    href: 'https://fae.moa.gov.tw/2025event/',
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="mt-section-gap px-margin-desktop">
      <div className="flex justify-between items-baseline mb-stack-lg">
        <h2 className="font-headline-lg text-headline-lg">SELECTED WORKS</h2>
        <span className="font-body-md text-body-md text-secondary">01 / 05</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {projects.map((p) => (
          <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer" className={`${p.span} ${p.offset} group cursor-pointer`}>
            <div className={`editorial-image-container overflow-hidden bg-surface-container mb-stack-sm ${p.aspect}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.title} className="w-full h-full object-cover transition-all duration-700" />
            </div>
            <div className="flex justify-between items-start mt-4">
              <h3 className="font-headline-md text-headline-md uppercase tracking-tight">{p.title}</h3>
              <p className="font-label-caps text-label-caps text-secondary mt-2">{p.tag}</p>
            </div>
          </a>
        ))}

        {/* Projects 4 & 5 side by side */}
        <div className="md:col-span-7 flex flex-col md:flex-row gap-gutter md:mt-12">
          {sideBySide.map((p) => (
            <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer" className={`flex-1 ${p.offset} group cursor-pointer`}>
              <div className="editorial-image-container overflow-hidden bg-surface-container mb-stack-sm aspect-[3/4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.title} className="w-full h-full object-cover transition-all duration-700" />
              </div>
              <h3 className="font-headline-md text-headline-md uppercase tracking-tight">{p.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
