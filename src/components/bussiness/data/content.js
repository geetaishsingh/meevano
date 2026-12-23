import {
  Crown, FileText, Handshake, Laptop, Percent, Rocket, ShoppingCart, UserRoundPlus, Wallet,
} from 'lucide-react'

const HOME = import.meta.env.VITE_HOME_URL || '/'
const SERVICES = import.meta.env.VITE_SERVICES_URL || '/services'

export const nav = [
  { label: 'Home', href: HOME },
  { label: 'Services', href: SERVICES },
  { label: 'Business model', href: '/business-model', current: true },
  { label: 'Trust', href: `${SERVICES}#trust` },
  { label: 'Support', href: `${SERVICES}#support` },
]

export const steps = [
  { icon: UserRoundPlus, title: 'Join GoWithUs', text: 'Sign up and tell us about your brand.' },
  { icon: Laptop, title: 'Get your website', text: 'We create and set up your personal website for you.' },
  { icon: Rocket, title: 'Grow your brand', text: 'Use your website to showcase, sell and get bookings.' },
  { icon: Handshake, title: 'Earn together', text: 'Get paid through subscriptions and commissions.' },
]

export const earnings = [
  { icon: Crown, title: 'Subscription', text: 'A simple plan for advanced features, tools and ongoing support.' },
  { icon: Percent, title: 'Transaction commission', text: 'A transparent commission on eligible sales and bookings.' },
]

export const benefits = [
  'Free website setup',
  'Professional brand presence',
  'Selling and engagement tools',
  'Website management options',
]

export const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 999,
    commission: 20,
    features: ['Personal website setup', 'Essential website tools', 'Basic support'],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 1999,
    commission: 15,
    popular: true,
    features: ['Advanced website features', 'Growth and engagement tools', 'Priority support'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 3999,
    commission: 10,
    features: ['All advanced features', 'Full management support', 'Dedicated assistance'],
  },
]

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

export const journey = [
  { icon: ShoppingCart, title: 'Customer payment' },
  { icon: FileText, title: 'Transaction tracking' },
  { icon: Percent, title: 'Fee disclosure' },
  { icon: Wallet, title: 'Creator payout' },
]

