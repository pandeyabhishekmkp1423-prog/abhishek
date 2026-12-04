import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

type Project = { title: string; category: string; description: string; url: string | null; image?: string };
const projects: Project[] = [
  { title: 'Garage Management System', category: 'Applications', description: 'Garage management platform covering entry, service workflow, billing and delivery.', url: 'https://early-olivedrab-sandpiper-32.hostingersite.com/branch/login', image: '/images/Garage Management System Showcase.png' },
  { title: 'Babaspkdedu — School ERP', category: 'Applications', description: 'School management system for students, fees, administration and reports.', url: 'https://babaspkdedu.in/admin', image: '/images/Education Technology Portfolio Showcase.png' },
  { title: 'Vibemerger CRM', category: 'Applications', description: 'Business management platform for clients, projects, tasks and operations.', url: 'https://portal.vibemergers.com/', image: '/images/Vibemerger CRM Operations Dashboard.png' },
  { title: 'Vibemergers', category: 'Websites', description: 'Corporate website and digital presence for an IT services company.', url: 'https://vibemergers.com/' },
  { title: 'Swapnil Pandey — Personal Portfolio', category: 'Websites', description: 'Personal portfolio website and online presence.', url: 'https://swapnilpandeyg.com/' },
  { title: 'Metawaves LMS', category: 'Applications', description: 'Learning management platform for students and instructors.', url: 'https://metawaves.ai/' },
  { title: 'Scentrun', category: 'Websites', description: 'Perfume e-commerce website and shopping experience.', url: 'https://scentrun.com/', image: '/images/Scentrun Luxury Perfume Platform.png' },
  { title: 'Sarvjan Hit Party', category: 'Websites', description: 'Political party website with membership workflows.', url: 'https://sarvjanhitparty.org/' },
  { title: 'Aakaar Digital', category: 'Websites', description: 'Digital marketing and IT solutions company website.', url: 'https://aakaardigital.com/' },
  { title: 'Vyom Media', category: 'Websites', description: 'Digital agency and SEO-focused business positioning.', url: 'https://vyommedia.com/' },
  { title: 'Pavaki Infra', category: 'Websites', description: 'Construction and infrastructure company website project.', url: 'https://pavakiinfra.com/' },
  { title: 'Canada Digital Tech', category: 'Websites', description: 'Website and digital presence project.', url: 'https://canadadigitaltech.ca/' },
  { title: 'Maple Tech Solutions', category: 'Websites', description: 'Website and digital presence project.', url: 'https://mapletechsolution.ca/' },
  { title: 'TechVora Inc.', category: 'Websites', description: 'Website and digital presence project.', url: 'https://techvorainc.ca/' },
  { title: 'My Cosmetic Surgery', category: 'Websites', description: 'Website and digital presence project.', url: 'https://mycosmeticsurgery.in/' },
  { title: 'Cigna USPills', category: 'Websites', description: 'Website and digital presence project.', url: 'https://cignauspills.com/' },
  { title: 'DV Kids Castle', category: 'Other Projects', description: 'Shopify e-commerce project.', url: null },
  { title: 'GaonMitra', category: 'Applications', description: 'Bilingual village marketplace application.', url: null },
  { title: 'TempFixApp / Roadking', category: 'Applications', description: 'Mobile application development.', url: null },
  { title: 'UGO Platform', category: 'Applications', description: 'Multi-component digital platform.', url: null },
  { title: 'Vote Vaani', category: 'Other Projects', description: 'Digital initiative and public engagement project.', url: null },
  { title: 'Wallgreenus', category: 'Websites', description: 'Website and digital presence project.', url: null },
  { title: 'Branding & Creative Projects', category: 'Other Projects', description: 'Logo, visual identity and marketing creative work.', url: null },
];
const featured = projects.filter((p) => ['Garage Management System', 'Vibemerger CRM', 'Scentrun'].includes(p.title) || p.title.toLowerCase().startsWith('babaspkdedu'));

function Preview({ title, image }: { title: string; image?: string }) {
  if (title.toLowerCase().startsWith('babaspkdedu')) image = '/images/Education Technology Portfolio Showcase.png';
  image = image ?? ({
    'Garage Management System': '/images/Garage Management System Showcase.png',
    'Babas PK Dedu — School ERP': '/images/Education Technology Portfolio Showcase.png',
    'Vibemerger CRM': '/images/Vibemerger CRM Operations Dashboard.png',
    'Scentrun': '/images/Scentrun Luxury Perfume Platform.png',
  } as Record<string, string>)[title];
  if (image) return <div className="w-full max-w-full aspect-[16/10] rounded-2xl bg-cream border border-ink/10 overflow-hidden"><img src={image} alt={`${title} project screenshot`} loading="lazy" decoding="async" className="block w-full h-full object-contain object-center" /></div>;
  return <div className="aspect-[16/10] rounded-2xl bg-cream border border-ink/10 overflow-hidden p-4" aria-label={`${title} preview placeholder`}><div className="h-full rounded-xl border border-ink/10 bg-vanilla" /></div>;
}

export const Projects = () => { const [filter, setFilter] = useState('All Work'); const shown = (filter === 'All Work' ? projects : projects.filter((p) => p.category === filter)).filter((p) => !featured.some((f) => f.title === p.title)); return <section id="projects" className="py-24 md:py-32"><div className="container"><div className="mb-14"><p className="eyebrow mb-5">Selected work</p><h2 className="text-[clamp(2.8rem,6vw,5.8rem)] font-extrabold tracking-[-.06em] leading-[.98]">A selection of<br/>real-world work.</h2></div><div className="grid md:grid-cols-2 gap-8 mb-24">{featured.map((p) => <article key={p.title} className="group"><Preview title={p.title}/><div className="flex justify-between gap-4 mt-5"><div><p className="eyebrow mb-2">Featured · {p.category}</p><h3 className="text-2xl font-extrabold tracking-[-.04em]">{p.title}</h3><p className="mt-2 text-base text-muted leading-7 max-w-md">{p.description}</p></div>{p.url && <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit ${p.title}`} className="shrink-0 w-10 h-10 rounded-full border border-ink/15 flex items-center justify-center group-hover:bg-ink group-hover:text-vanilla"><ExternalLink size={16}/></a>}</div></article>)}</div><div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"><div><p className="eyebrow mb-3">More projects</p><h3 className="text-3xl md:text-4xl font-extrabold tracking-[-.05em]">More of the work.</h3></div><div className="flex flex-wrap gap-2">{['All Work','Websites','Applications','Other Projects'].map((x) => <button key={x} onClick={() => setFilter(x)} className={`px-4 py-2 rounded-full text-sm font-bold border ${filter === x ? 'bg-ink text-vanilla border-ink' : 'border-ink/15 hover:border-ink/40'}`}>{x}</button>)}</div></div><div className="grid md:grid-cols-2 gap-x-12">{shown.map((p, i) => <article key={p.title} className="border-t rule py-6 group"><div className="flex justify-between gap-6"><div className="min-w-0 flex gap-4"><span className="text-indigo-muted text-sm pt-1">{String(i + 1).padStart(2, '0')}</span><div><p className="eyebrow mb-2">{p.category}</p><h4 className="text-xl md:text-2xl font-extrabold tracking-[-.03em]">{p.title}</h4><p className="mt-2 text-sm md:text-base text-muted leading-6">{p.description}</p></div></div>{p.url ? <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit ${p.title}`} className="shrink-0 w-9 h-9 rounded-full border border-ink/15 flex items-center justify-center group-hover:bg-ink group-hover:text-vanilla"><ExternalLink size={15}/></a> : <span className="shrink-0 text-xs text-muted text-right">Details available<br/>on request</span>}</div></article>)}</div><div className="mt-16 max-w-2xl border-l-2 border-indigo-muted pl-6"><p className="text-xl font-bold">This is just a selection of my work.</p><p className="mt-3 text-base text-muted leading-7">Beyond the projects featured here, I've also worked on additional websites, internal tools, business applications, integrations, automation, UI improvements, deployment and ongoing development.</p></div></div></section>; };
