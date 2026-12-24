import { Headphones, Layers, ShieldCheck } from 'lucide-react'

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Business model', href: '/business-model' },
  { label: 'Trust', href: '/trust' },
  { label: 'Support', href: '/support' },
]

export const steps = [
  { title: 'Pick your services', text: 'Add one, or all twelve. Your plan covers only what you choose.' },
  { title: 'We scope and build', text: 'You get a written scope and quote first. Work starts when you approve it.' },
  { title: 'We run it with you', text: 'Hosting, updates and security continue under the same team that built the site.' },
  { title: 'Add more as you grow', text: 'Bring in SEO, analytics or a store when the business is ready for it.' },
]

export const trust = [
  { icon: Layers, title: 'All-in-one solution', text: 'Website, domain, hosting and growth sit with one team, so nothing falls between suppliers.' },
  { icon: ShieldCheck, title: 'Secure and reliable', text: 'SSL, regular backups and routine checkups protect your site and your visitors’ data.' },
  { icon: Headphones, title: 'Expert support', text: 'You talk to people who know your website, before launch and after it.' },
]

export const faqs = [
  { q: 'Can I take just one service?', a: 'Yes. Every service works on its own. Many people begin with a website or a domain and add the rest later.' },
  { q: 'I already have a website. Can you take it over?', a: 'Yes. Choose website management, maintenance or hosting. We review your current site first and tell you what it needs.' },
  { q: 'Which website do I need: personal, portfolio or store?', a: 'Choose personal if people look you up by name, portfolio if they hire you for your work, and e-commerce if they buy from the page. We can also combine them.' },
  { q: 'How is the price decided?', a: 'By the services in your plan and the size of the site. Send your plan and you get a written quote before any work begins.' },
]
