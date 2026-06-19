import { CurriculumDay, Testimonial, FAQItem } from './types';

export const CURRICULUM_DATA: CurriculumDay[] = [
  {
    day: 1,
    title: 'Automated & No-Code Algo Foundations',
    subtitle: 'Decode Systematic Logic Without Writing Complex Code',
    tags: ['System Logic', 'TradingView Setup'],
    topics: [
      'Understanding systematic vs. emotional trading systems',
      'Introduction to rule-based trading (If-Then logical parameters)',
      'Spotting high-probability repeatable chart setups on TradingView',
      'Selecting technical variables: Moving Averages, RSI, and Volume profiles for automation'
    ],
    duration: '2.5 Hours • Live Interactive',
    outcome: 'You will understand the core foundations of system thinking and will be able to turn any manual chart setup into a precise, rule-based algorithmic model.'
  },
  {
    day: 2,
    title: 'Connecting Charts to Broker APIs (Bridges)',
    subtitle: 'Live Alert Signal Flows and Instant Execution Engines',
    tags: ['Webhook Bridges', 'API Integrations'],
    topics: [
      'Connecting TradingView Alert Webhooks to automated bridge tools',
      'Triggering instant market orders in less than 500 milliseconds',
      'Selecting proper options strike prices and contract margins automatically',
      'Multi-broker scaling: How to trigger trades on multiple accounts with one chart signal'
    ],
    duration: '3.0 Hours • Strategy Focus',
    outcome: 'You will successfully construct and test a live, automated webhook connection that triggers paper-trades instantly when your chosen chart rules hit.'
  },
  {
    day: 3,
    title: 'Risk Controls, Automation Safety & Scaling',
    subtitle: 'Deploying Algorithms securely to Cloud Servers',
    tags: ['Cloud Servers', 'Risk Controls'],
    topics: [
      'Implementing emergency stop-losses, trailing brackets, and max daily drawdown filters',
      'Backtesting strategies across 5+ years of historic data for proof-of-work validation',
      'Multi-indicator filtration to completely weed out choppy lateral market noise',
      'Deploying your automated setups to run 24/7 on remote high-speed cloud hosts'
    ],
    duration: '2.5 Hours • Portfolio Scaling',
    outcome: 'You will leave with a complete system-level risk roadmap, solid backtesting guidelines, and the skills needed to securely deploy serverless trading robots.'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Mehta',
    role: 'Software Engineer, Bangalore',
    achievement: 'Automated personal trading with 100% emotional discipline',
    content: 'Before the masterclass, I was overtrading and ruining accounts. Mandeep sir\'s no-code webhook setups changed everything. Now, my computer executes the trades at the exact support levels without me staring at the screen all day. My performance is finally disciplined and net profitable!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    badge: '₹42,300 Profit Net',
    rating: 5
  },
  {
    id: 't2',
    name: 'Priyanka Patel',
    role: 'Housewife & Part-time Trader, Ahmedabad',
    achievement: 'Consistent morning automated earnings of ₹2k-4k',
    content: 'I only have a short time in the mornings. Setting up the automated RSI crossover breakout trigger was so simple! I don\'t have to sit. The alert hits, the API bridge takes the position, and exits automatically. A blessing for busy homemakers!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    badge: '84% Accuracy Rate',
    rating: 5
  },
  {
    id: 't3',
    name: 'Amit Sharma',
    role: 'College Student & Tech Enthusiast, Delhi',
    achievement: 'Built 3 stable active automated bots',
    content: 'I had zero coding background, but Mandeep sir explained options and webhook logic so clearly. No Python required. Best part was setting up automatic stop-loss triggers. Highly recommended for absolute beginners.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    badge: 'Capital Grew 2.5x',
    rating: 5
  }
];

export const BONUSES_DATA = [
  {
    title: 'No-Code Algo Scalping Ultimate Cheat Sheet',
    value: '₹1,999',
    description: 'A physical printable PDF summarizing the exact chart patterns, candlestick triggers, and strike selection rules for immediate lookup during live trading minutes.',
    icon: 'FileText'
  },
  {
    title: 'Lifetime Access to Private Algo Alerts Community',
    value: '₹4,999',
    description: 'Our private Discord/Telegram group where we share weekly high-probability market structures, support zones, and live feedback on charts submitted by core students.',
    icon: 'MessageSquareIcon'
  },
  {
    title: 'Interactive Trading ROI Compounder Sheet',
    value: '₹999',
    description: 'A custom automated Excel template to plan your risk size, track daily metrics, watch return percentages compound, and review metrics to scale trading capital.',
    icon: 'Calculator'
  },
  {
    title: 'Post-Bootcamp Q&A Live Session',
    value: '₹1,499',
    description: 'An exclusive extra weekend video conference with our lead mentor team to look over your personal trades, solve doubt barriers, and get direct constructive advice.',
    icon: 'Video'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: 'Do I need to know how to write code (like Python or C++)?',
    answer: 'Absolutely not! This entire mentorship is designed around No-Code Algo Trading. We teach you how to build, test, and automate systems using user-friendly, visual charting tools and modern webhook connectors, so you never write a single line of code.',
    category: 'general'
  },
  {
    question: 'Will there be live recordings of the bootcamp sessions?',
    answer: 'Yes! All registered participants get lifetime access to recorded video playbacks and step-by-step PDF manuals, so you can re-watch the setup guides and practice at your own comfortable pace.',
    category: 'support'
  },
  {
    question: 'Do I need expensive software, server setups, or a large capital?',
    answer: 'No. You can start practicing and backtesting trading algorithms with ₹0 using free charting resources like TradingView. We teach you how to use free or highly affordable modern webhook connectors that do not require monthly server fees.',
    category: 'requirements'
  },
  {
    question: 'Are there any recurring hidden fees for signing up?',
    answer: 'There are absolutely no hidden charges. It is a one-time free registration as sponsored by our community to help secure your slot and build your foundations.',
    category: 'fees'
  },
  {
    question: 'Will I get buy/sell signals or automated tips?',
    answer: 'No. This is a purely educational mentorship. Our program is an educational provider. We do not offer direct financial tips or automated copy-trading. We teach you how to analyze, build, and deploy your own systems so you are fully independent and professional.',
    category: 'general'
  }
];
