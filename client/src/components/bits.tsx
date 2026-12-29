import { ArrowRight, ArrowUpRight } from 'lucide-react';

export function Phone({ src, alt, w = 330, h = 733, eager = false }: { src: string; alt: string; w?: number; h?: number; eager?: boolean }) {
  return (
    <figure className="phone">
      <img src={src} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} />
    </figure>
  );
}

export function CaseLink({ slug }: { slug: string }) {
  return (
    <a className="btn btn-main" href={`/work/${slug}`}>
      Read the case study <ArrowRight size={17} className="arrow" aria-hidden />
    </a>
  );
}

export function OutLink({ href, children }: { href?: string; children: string }) {
  return (
    <a className="lnk" href={href} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight size={16} aria-hidden />
    </a>
  );
}

export function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="lnk" href={href}>
      {children} <ArrowRight size={16} className="arrow" aria-hidden />
    </a>
  );
}

export function SmallProjects({ items }: { items: { title: string; desc: string; year: string; href: string }[] }) {
  return (
    <ul className="rows">
      {items.map((p) => (
        <li key={p.title}><OutLink href={p.href}>{p.title}</OutLink><span>{p.desc}</span><time>{p.year}</time></li>
      ))}
    </ul>
  );
}
