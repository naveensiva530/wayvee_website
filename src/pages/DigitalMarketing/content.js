import ads from '@/assets/images/marketing/ads.webp'
import branding from '@/assets/images/marketing/branding.webp'
import noAnswer from '@/assets/images/marketing/no-answer.webp'
import page from '@/assets/images/marketing/page.webp'
import sales from '@/assets/images/marketing/sales.webp'
import search from '@/assets/images/marketing/search.webp'
import social from '@/assets/images/marketing/social.webp'
import team from '@/assets/images/marketing/team.webp'
import video from '@/assets/images/marketing/video.webp'
import website from '@/assets/images/marketing/website.webp'
import { marketingIcon } from '@/components/service/marketingIcon'

/* The words come from the client's document "WayVee agency website content". */

export const FACTS = [
  ['100+', 'strategic clients'],
  ['20+', 'campaigns'],
  ['3,000+', 'qualified leads'],
]

export const FORM = {
  topic: 'digital marketing',
  services: ['Branding', 'Ads', 'Social media', 'Website or landing page', 'Video', 'SEO', 'Sales support', 'Not sure yet'],
  size: ['Team size', ['1 to 10', '11 to 50', '51 to 200', 'More than 200']],
}

export const PROBLEMS = [
  {
    name: 'Nobody owns the result',
    text: 'One person for design, another for ads and someone else for the website.',
    photo: team,
  },
  {
    name: 'The page loses the clicks',
    text: 'The ads bring people in, but the page does not turn them into enquiries.',
    photo: page,
  },
  {
    name: 'Leads that never pick up',
    text: 'The sales team calls and calls, and gets no answer.',
    photo: noAnswer,
  },
]

export const SERVICES = [
  {
    name: 'Performance Marketing',
    text: 'Drive business growth through strategic, data-driven advertising campaigns. We create, manage and optimise paid campaigns across Google and Meta to reach the right audience and generate quality leads.',
    points: [
      'Google Ads Management',
      'Meta Ads (Facebook & Instagram)',
      'Audience Targeting & Retargeting',
      'Campaign Optimisation',
      'Lead Generation',
      'Performance Analytics & Reporting',
    ],
    photo: ads,
  },
  {
    name: 'Branding & Design',
    text: 'Build a distinctive brand identity that communicates your business values and creates a lasting impression. From visual identity to marketing creatives, we ensure consistency across every customer touchpoint.',
    points: [
      'Logo & Brand Identity',
      'Brand Guidelines',
      'Colour & Typography Systems',
      'Social Media Creatives',
      'Advertising Designs',
      'Corporate Presentations',
    ],
    photo: branding,
  },
  {
    name: 'Social Media Marketing',
    text: 'Strengthen your digital presence with strategic content and consistent social media management. We create engaging content that builds brand awareness, connects with your audience and supports business growth.',
    points: [
      'Social Media Strategy',
      'Content Planning & Calendars',
      'Creative Post Designs',
      'Reels & Short-form Videos',
      'Carousel Content',
      'Account Management & Performance Tracking',
    ],
    photo: social,
  },
  {
    name: 'Websites & Landing Pages',
    text: 'Fast, mobile-friendly pages with one job: turn visitors into enquiries. Forms, CRM and tracking are connected from the start.',
    points: ['Lead forms', 'WhatsApp', 'CRM', 'Tracking'],
    photo: website,
  },
]

export const MORE_SERVICES = [
  {
    name: 'Video and content',
    text: 'Short reels, product explainers and ad scripts that hold attention from the first three seconds.',
    photo: video,
  },
  {
    name: 'SEO, AEO and GEO',
    text: 'Get found on Google, in direct answers, and in AI tools such as ChatGPT, Gemini and Perplexity.',
    photo: search,
  },
  {
    name: 'Sales support',
    text: 'We listen to your sales calls, find where good leads go cold and coach your team to close more of them.',
    photo: sales,
  },
]

/* Name on the page, icon */
export const DELIVERABLES = [
  ['Meta Ads', marketingIcon('meta')],
  ['Google Ads', marketingIcon('google-ads')],
  ['Social Media Management', marketingIcon('instagram')],
  ['Graphic Design', marketingIcon('illustrator')],
  ['Brand Guidelines', marketingIcon('figma')],
  ['Landing Page & Website', marketingIcon('wordpress')],
  ['Tracking & Reporting', marketingIcon('google-analytics')],
  ['Content Creation', marketingIcon('canva')],
  ['Production & Video Generation', marketingIcon('premiere')],
  ['WhatsApp Marketing', marketingIcon('whatsapp')],
  ['Email Marketing', marketingIcon('gmail')],
  ['SEO', marketingIcon('google')],
  ['AEO', marketingIcon('perplexity')],
  ['GEO', marketingIcon('gemini')],
  ['Sales Support', marketingIcon('support')],
]

export const REASONS = [
  [
    'Strategy comes first',
    marketingIcon('idea'),
    'We study your competitors and your customers before we design a single ad.',
  ],
  [
    'Senior people on your account',
    marketingIcon('team'),
    'Experienced technology and business leaders guide the work directly.',
  ],
  [
    'We measure lead quality',
    marketingIcon('quality'),
    'Likes are nice. We judge a campaign by the enquiries your team can actually sell to.',
  ],
  [
    'We stay after the lead arrives',
    marketingIcon('support'),
    'Our sales support helps your team follow up faster and close better.',
  ],
]

export const STEPS = [
  [
    'Discover',
    'We review your brand, social pages, website and competitors to find what is holding you back.',
    marketingIcon('discover'),
  ],
  [
    'Strategise',
    'You get a clear plan: who to reach, what to say, where to advertise and what the page should do.',
    marketingIcon('plan'),
  ],
  [
    'Execute',
    'We make the designs and videos, build the landing page and launch the campaigns.',
    marketingIcon('launch'),
  ],
  [
    'Optimise',
    'We check lead quality daily, keep what works and move the budget to the best campaigns.',
    marketingIcon('optimise'),
  ],
]

export const QUESTIONS = [
  {
    question: 'What kind of businesses do you work with?',
    answer: 'Software and technology companies, local businesses, education, retail, healthcare and service brands.',
  },
  {
    question: 'Can I take only one service?',
    answer:
      'Yes. You can start with branding, ads, a website or any other single service, and add more when you need it.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'It depends on the services, the amount of content and your ad budget. We give you a clear quote after the first call.',
  },
  {
    question: 'Is the ad budget included in your fee?',
    answer:
      'No. The ad budget goes to Meta or Google. Our fee covers the strategy, creative work and campaign management.',
  },
  {
    question: 'Do you guarantee a number of leads?',
    answer:
      'No honest agency can. We agree on a target with you, report every week and keep improving the cost of each qualified lead.',
  },
  {
    question: 'Will the leads come into my CRM?',
    answer: 'Yes, if your CRM supports it. We can also send them to a shared sheet or WhatsApp.',
  },
]
