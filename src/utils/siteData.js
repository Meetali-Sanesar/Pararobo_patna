import industryHealthcare from '../assets/industryHealthcare.jpg';
import industryEducation from '../assets/industryEducation.jpg';
import industryFinance from '../assets/industryFinance.jpg';
import industryRetail from '../assets/industryRetail.jpg';
import industryManufacturing from '../assets/industryManufacturing.jpg';

export const navItems = [
  { label: 'Home', href: '#hero', id: 'hero' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Industries', href: '#industries', id: 'industries' },
  { label: 'Why Pararobo', href: '#why-pararobo', id: 'why-pararobo' },
  { label: 'Our Work', href: '#work', id: 'work' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const serviceOptions = [
  'Custom Web & SaaS Platforms',
  'Mobile App Engineering',
  'AI, Automation & Robotics Integration',
  'Cloud Architecture & DevOps',
  'UI/UX Product Design',
  'Enterprise System Modernization',
];

export const servicesData = [
  {
    id: 'web-saas',
    title: 'Custom Web & SaaS Platforms',
    description:
      'High-performance web applications, customer portals, and multi-tenant SaaS products engineered with React, modern APIs, and resilient data layers.',
    tag: 'Full-Stack Engineering',
    deliverables: ['React & Next-Gen Frontends', 'API & Microservice Design', 'Multi-Tenant Architecture'],
    accent: 'bg-ice text-electric',
  },
  {
    id: 'mobile',
    title: 'Mobile App Engineering',
    description:
      'Cross-platform and native mobile experiences designed for speed, offline reliability, and intuitive field or consumer workflows.',
    tag: 'iOS & Android',
    deliverables: ['Cross-Platform Apps', 'Offline-First Sync', 'Smooth Native Gestures'],
    accent: 'bg-sage text-charcoal',
  },
  {
    id: 'ai-robotics',
    title: 'AI, Automation & Robotics Integration',
    description:
      'Practical intelligent workflows, computer vision pipelines, and connected hardware-software bridges tailored for real operational environments.',
    tag: 'Intelligent Systems',
    deliverables: ['Workflow Automation', 'Applied Computer Vision', 'Edge Telemetry Bridges'],
    accent: 'bg-warmOrange/35 text-charcoal',
  },
  {
    id: 'cloud',
    title: 'Cloud Architecture & DevOps',
    description:
      'Automated CI/CD pipelines, containerized deployments, observability, and cost-aware cloud infrastructure built for scale.',
    tag: 'Cloud & Reliability',
    deliverables: ['CI/CD Pipelines', 'Container Orchestration', 'Monitoring & Observability'],
    accent: 'bg-ice text-electric',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Product Design',
    description:
      'Research-backed design systems, interactive prototypes, and accessible interfaces that turn complex workflows into effortless journeys.',
    tag: 'Design Systems',
    deliverables: ['Component Libraries', 'Interactive Prototypes', 'Usability Architecture'],
    accent: 'bg-sage text-charcoal',
  },
  {
    id: 'modernization',
    title: 'Enterprise System Modernization',
    description:
      'Migrating legacy ERPs, spreadsheets, and fragmented tools into unified, secure digital platforms with clean data continuity.',
    tag: 'Digital Transformation',
    deliverables: ['Legacy Data Migration', 'Unified Admin Portals', 'Role-Based Access Control'],
    accent: 'bg-warmOrange/35 text-charcoal',
  },
];

export const industriesData = [
  {
    name: 'Healthcare',
    summary: 'Patient scheduling, diagnostic workflow automation, and clinical operations dashboards.',
    focus: 'Clinical Workflows',
    image: industryHealthcare,
    alt: 'Modern hospital operating room and clinical technology environment',
  },
  {
    name: 'Education',
    summary: 'Interactive learning portals, assessment engines, and campus operations software.',
    focus: 'EdTech Platforms',
    image: industryEducation,
    alt: 'Modern university lecture hall and learning environment',
  },
  {
    name: 'Finance',
    summary: 'Secure billing engines, verification workflows, and audit-ready financial reporting.',
    focus: 'FinTech & Operations',
    image: industryFinance,
    alt: 'Modern financial district skyline',
  },
  {
    name: 'Retail',
    summary: 'Omnichannel storefronts, inventory synchronization, and streamlined checkout flows.',
    focus: 'Commerce & POS',
    image: industryRetail,
    alt: 'Modern retail interior and shopping space',
  },
  {
    name: 'Manufacturing',
    summary: 'Shop-floor telemetry, predictive maintenance alerts, and automated quality tracking.',
    focus: 'Industrial Automation',
    image: industryManufacturing,
    alt: 'Automated robotics in a modern manufacturing facility',
  },
];

export const whyPararoboPillars = [
  {
    number: '01',
    title: 'Engineering Precision First',
    description:
      'Clean architecture, automated testing, and maintainable codebases built to outlast quick-fix templates.',
  },
  {
    number: '02',
    title: 'Transparent Sprint Delivery',
    description:
      'Live staging previews, clear milestones, and direct collaboration with the engineers building your product.',
  },
  {
    number: '03',
    title: 'Context-Aware Problem Solving',
    description:
      'Software designed around real bandwidth, device, and operational realities across growing regional and global markets.',
  },
  {
    number: '04',
    title: 'Built for Long-Term Ownership',
    description:
      'Comprehensive documentation, modular handoffs, and ongoing technical partnership as your business evolves.',
  },
];

export const workCaseStudies = [
  {
    id: 'web-platform',
    type: 'website',
    category: 'Web & SaaS Platform',
    title: 'Commerce & Operations Portal',
    description:
      'A responsive web storefront and order-management workspace engineered for fast catalog browsing and unified inventory control.',
    capabilities: ['Responsive Web App', 'Order Workflow', 'Role-Based Admin'],
  },
  {
    id: 'mobile-app',
    type: 'mobile',
    category: 'Mobile Application',
    title: 'Field Dispatch & Service App',
    description:
      'A mobile-first companion application enabling on-ground teams to capture status updates, scan codes, and sync reliably.',
    capabilities: ['Offline-Ready Sync', 'Live Status Updates', 'Clean Mobile UI'],
  },
  {
    id: 'analytics-dashboard',
    type: 'dashboard',
    category: 'Operations Dashboard',
    title: 'Telemetry & Fleet Command UI',
    description:
      'An interactive command dashboard uniting sensor feeds, exception alerts, and operational reporting in one clear view.',
    capabilities: ['Real-Time Streams', 'Alert Escalation', 'Audit Export'],
  },
];

export const companyStats = [
  { value: '6+', label: 'Years Experience' },
  { value: '120+', label: 'Projects Completed' },
  { value: '50+', label: 'Happy Clients' },
  { value: '24/7', label: 'Dedicated Support' },
];

export const contactPlaceholders = {
  email: 'info@pararobo.in',
  phone: '+91 90286 03666',
  whatsappUrl: 'https://wa.me/919028603666?text=Hi%20Pararobo%2C%20I%20want%20to%20build%20something%20for%20my%20business!',
  hours: '24/7 Dedicated Support',
};
