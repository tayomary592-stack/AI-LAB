export interface NavItem {
  label: string;
  href: string;
}

export interface PillarItem {
  title: string;
  description: string;
  icon: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  featured?: boolean;
}

export interface WhyUsItem {
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ContactChannel {
  title: string;
  detail: string;
  icon: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_PILLARS: PillarItem[] = [
  {
    title: 'Our Mission',
    description:
      'To build accessible, reliable, and intelligent AI software that solves everyday operational bottlenecks, bridges human communication, and empowers organisations to work smarter.',
    icon: 'target',
  },
  {
    title: 'Our Vision',
    description:
      'To become a trusted technology partner recognized for advancing practical AI adoption, inclusive language technology, and purposeful automation across industries.',
    icon: 'visibility',
  },
  {
    title: 'Commitment to Innovation',
    description:
      'We continuously explore emerging AI architectures and software engineering practices so every solution we deliver is built for long-term clarity, security, and adaptability.',
    icon: 'biotech',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-software-development',
    title: 'AI Software Development',
    description:
      'Developing intelligent software, websites and applications that solve real-world problems.',
    icon: 'code',
  },
  {
    id: 'ai-language-translation',
    title: 'AI-Powered Language Translation',
    description:
      'Building intelligent translation technologies that help people communicate across different languages.',
    icon: 'translate',
  },
  {
    id: 'ai-chatbots',
    title: 'AI Chatbots and Virtual Assistants',
    description:
      'Creating intelligent assistants that interact with users and provide useful responses.',
    icon: 'smart_toy',
  },
  {
    id: 'nlp',
    title: 'Natural Language Processing',
    description: 'Developing systems that understand and process human language.',
    icon: 'psychology',
  },
  {
    id: 'voice-speech-ai',
    title: 'Voice and Speech AI',
    description:
      'Building technology for speech recognition, voice processing and intelligent communication.',
    icon: 'record_voice_over',
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description:
      'Helping businesses automate repetitive tasks and improve their workflows.',
    icon: 'bolt',
  },
  {
    id: 'ml-data-intelligence',
    title: 'Machine Learning and Data Intelligence',
    description:
      'Developing intelligent systems that learn from data, recognise patterns and support decision-making.',
    icon: 'insights',
    featured: true,
  },
];

export const SERVICE_SELECT_OPTIONS: string[] = [
  ...SERVICES.map((service) => service.title),
  'Custom AI Consultation',
];

export const BUDGET_OPTIONS: string[] = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000+',
  'To be discussed',
];

export const WHY_CHOOSE_US: WhyUsItem[] = [
  {
    title: 'Innovative Thinking',
    description: 'Fresh architectural approaches tailored to modern AI challenges.',
    icon: 'lightbulb',
  },
  {
    title: 'Intelligent Technology',
    description: 'Purpose-built models, automation, and software engineered to perform.',
    icon: 'hub',
  },
  {
    title: 'Practical Problem-Solving',
    description:
      'Technology focused on measurable operational clarity, never complexity for its own sake.',
    icon: 'build',
  },
  {
    title: 'Customer-Focused Solutions',
    description: 'Every engagement aligns directly with your users, workflows, and goals.',
    icon: 'handshake',
  },
  {
    title: 'Commitment to Quality',
    description: 'Clean codebases, thorough testing, and dependable post-launch support.',
    icon: 'verified',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'Step 01',
    title: 'Project Discovery',
    description:
      'Understanding your problem space, users, data readiness, and technical requirements.',
  },
  {
    step: 'Step 02',
    title: 'Planning and Strategy',
    description:
      'Defining the AI architecture, project roadmap, milestones, and delivery scope.',
  },
  {
    step: 'Step 03',
    title: 'Design and Development',
    description:
      'Crafting intuitive interfaces and engineering the underlying models and software.',
  },
  {
    step: 'Step 04',
    title: 'Testing and Deployment',
    description:
      'Validating accuracy, performance, and security before launching to production.',
  },
  {
    step: 'Step 05',
    title: 'Support and Improvement',
    description:
      'Ongoing monitoring, model refinement, and feature evolution as your needs grow.',
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    title: 'Phone',
    detail: 'Official phone number placeholder',
    icon: 'call',
  },
  {
    title: 'Office Address',
    detail: 'Official office address placeholder',
    icon: 'location_on',
  },
  {
    title: 'Social Media',
    detail: 'Official social links placeholder',
    icon: 'public',
  },
];

export const HERO_IMAGE_HOTLINK =
  'https://lh3.googleusercontent.com/aida/ALJJyrAfmCoF3oA2mvkR8M4TmYRY3brDyRKKMYJFdq6NDa6VIXUK0ukwhV9ia5nQZb6Y-SLrRLb97xKdzom900ZBgflSdsbOnX_mS664E4YLtgPkdC50Yo3t4VznIHWXzjSS0aHaFbUw81Euc3tcGz4TMv_Gm2D3n_cW2HitjsEA-LRapaPNGKfZL5n8xqtVzskdiQjzK5rBVjFYz7N35YgPa5bNgYIVg9Q-amumAkE2VjwEjEKezUvBAXbozA';

export const HERO_IMAGE_LOCAL = '/src/assets/images/hero_ai_network_1796848601590.jpg';
export const SUPPORT_EMAIL = 'support@codershost.com';
