import {
  Award,
  ChartNoAxesColumn,
  Globe,
  Images,
  MonitorSmartphone,
  Search,
  Server,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  UsersRound,
  Wrench,
} from 'lucide-react'
import personal from '../assets/images/personal.webp'
import branding from '../assets/images/branding.webp'
import portfolio from '../assets/images/portfolio.webp'
import ecommerce from '../assets/images/ecommerce.webp'
import hosting from '../assets/images/hosting.webp'
import domain from '../assets/images/domain.webp'
import management from '../assets/images/management.webp'
import maintenance from '../assets/images/maintenance.webp'
import security from '../assets/images/security.webp'
import analytics from '../assets/images/analytics.webp'
import seo from '../assets/images/seo.webp'
import crm from '../assets/images/crm.webp'

export const groups = [
  {
    id: 'build',
    title: 'Build',
    services: [
      {
        id: 'personal',
        name: 'Personal website creation',
        text: 'A custom, professional website for your brand, profile or identity.',
        icon: MonitorSmartphone,
        image: personal,
        includes: ['Design made for you, not a stock theme', 'Pages for your story, work and contact details', 'Works on phone, tablet and desktop', 'Ready to connect to your own domain'],
      },
      {
        id: 'branding',
        name: 'Personal branding',
        text: 'A strong, credible online brand people remember.',
        icon: Award,
        image: branding,
        includes: ['Logo, colours and typefaces', 'A clear message and tone of voice', 'Matching profile images and banners', 'A short guide so everything stays consistent'],
      },
      {
        id: 'portfolio',
        name: 'Portfolio website',
        text: 'Your work, skills, achievements and projects, shown beautifully.',
        icon: Images,
        image: portfolio,
        includes: ['Project pages with images and video', 'Filters by type of work', 'A page for skills and achievements', 'An enquiry form for new clients'],
      },
      {
        id: 'ecommerce',
        name: 'E-commerce website',
        text: 'An online store that sells your products or services from day one.',
        icon: ShoppingCart,
        image: ecommerce,
        includes: ['Product pages, cart and checkout', 'Online payments set up for you', 'Stock, orders and discount codes', 'Order emails for you and your buyers'],
      },
    ],
  },
  {
    id: 'run',
    title: 'Manage',
    services: [
      {
        id: 'hosting',
        name: 'Website hosting',
        text: 'Reliable, fast and secure hosting that keeps your website online.',
        icon: Server,
        image: hosting,
        includes: ['Setup and migration of your site', 'SSL certificate installed', 'Speed and uptime monitoring', 'Room to grow as traffic rises'],
      },
      {
        id: 'domain',
        name: 'Domain management',
        text: 'Register, connect and manage your domain with complete support.',
        icon: Globe,
        image: domain,
        includes: ['Name search and registration', 'DNS and business email records', 'Renewal reminders', 'Help moving from another registrar'],
      },
      {
        id: 'management',
        name: 'Website management',
        text: 'Your website, content and updates, managed end to end.',
        icon: SlidersHorizontal,
        image: management,
        includes: ['Text, image and page changes', 'New posts and products added', 'One place to send requests', 'A summary of what changed'],
      },
      {
        id: 'maintenance',
        name: 'Website maintenance',
        text: 'Regular checkups, updates and tuning for a smooth experience.',
        icon: Wrench,
        image: maintenance,
        includes: ['Software and plugin updates', 'Broken link and form checks', 'Performance tuning', 'Fixes when something stops working'],
      },
      {
        id: 'security',
        name: 'Security and data protection',
        text: 'Advanced security, SSL and regular backups for your site and its users.',
        icon: ShieldCheck,
        image: security,
        includes: ['SSL and firewall setup', 'Malware scans', 'Regular backups and restores', 'Access control for your team'],
      },
    ],
  },
  {
    id: 'grow',
    title: 'Grow',
    services: [
      {
        id: 'analytics',
        name: 'Website analytics',
        text: 'Track traffic, user behaviour and performance to make smarter decisions.',
        icon: ChartNoAxesColumn,
        image: analytics,
        includes: ['Tracking set up correctly', 'A dashboard you can read at a glance', 'Goals for sales, sign-ups and enquiries', 'Plain-language notes on what to do next'],
      },
      {
        id: 'seo',
        name: 'SEO and online visibility',
        text: 'Improve your ranking, get more traffic and grow your reach.',
        icon: Search,
        image: seo,
        includes: ['Keyword research for your market', 'Page titles, content and structure', 'Technical fixes search engines look for', 'Local and business profile setup'],
      },
      {
        id: 'crm',
        name: 'Customer relationship management',
        text: 'Customers, leads, interactions and follow-ups in one powerful system.',
        icon: UsersRound,
        image: crm,
        includes: ['Contacts and leads in one list', 'Enquiry forms connected to it', 'Follow-up reminders', 'A simple pipeline from lead to sale'],
      },
    ],
  },
]

export const allServices = groups.flatMap((g) => g.services)
