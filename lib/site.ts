export const SITE = {
  name: 'Heph Ads Media',
  tagline: 'Think Ads! Think Heph Ads Media!',
  whatsappNumber: '2349071518858',
  whatsappDisplay: '+234 907 151 8858',
  email: 'ayoopefaro@gmail.com',
  country: 'Nigeria',
} as const

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const WA_MESSAGES = {
  general: "Hi Heph Ads Media, I'd like to talk about advertising for my brand.",
  billboards: "Hi Heph Ads Media, I'm interested in billboard advertising.",
} as const

export type NavLink = {
  href: string
  label: string
}

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/billboards', label: 'Billboards' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export type ServiceImage = {
  src: string
  alt: string
  caption: string
}

export type Service = {
  slug: string
  name: string
  description: string
  message: string
  kicker: string
  lead: string
  body: string
  format: string
  placement: string
  fit: string[]
  highlights?: string[]
  image: ServiceImage
}

export const SERVICES: Service[] = [
  {
    slug: 'digital-display-billboards',
    name: 'Digital Display Billboards',
    description:
      'Full-motion LED screens in busy public spaces, running your message through the day and into the night.',
    message: "Hi Heph Ads Media, I'm interested in Digital Display Billboards.",
    kicker: 'Out-of-home',
    lead: 'Smart digital billboard technology controlled remotely from your phone or laptop—allowing fast creative updates, scheduled rotations, and high-contrast visibility day and night.',
    body: 'Digital display billboards are large LED screens that play full-motion ads in the places people pass every day. Your message can run as video or as a sequence of bold frames, so it still lands when someone only glances up for a few seconds. We help you choose the screen and the schedule, then keep watch once the campaign is live.',
    format: 'Full-motion ads built for LED screens.',
    placement: 'Busy public spaces: roads, junctions and city locations.',
    highlights: [
      'Remote scheduling from phone or laptop',
      'Day and night LED screen clarity',
      'Instant creative updates with zero print delays',
    ],
    fit: [
      'Launching a product, store or event',
      'Staying visible in high-traffic public places',
      'Campaigns built around a strong visual idea',
    ],
    image: {
      src: '/images/curved-led-screen.jpg',
      alt: 'A large curved LED billboard wrapping the corner of a city building at night, playing full-motion ads',
      caption: 'A curved digital display billboard on a city corner at night',
    },
  },
  {
    slug: 'display-ads',
    name: 'Display Ads',
    description:
      'Image and banner ads placed across the websites and apps your audience already visits.',
    message: "Hi Heph Ads Media, I'm interested in Display Ads.",
    kicker: 'Online',
    lead: 'Your brand beside the content people are already reading, watching and scrolling.',
    body: 'Display ads are the image and banner ads that appear on websites and inside apps. They keep your brand in front of your audience as they browse, and they can send people straight to your website, a landing page or your WhatsApp. We design the creative for the placement and choose where it appears.',
    format: 'Image and banner ads in a range of sizes.',
    placement: 'Across the websites and apps your audience already visits.',
    fit: [
      'Keeping your brand in front of people as they browse',
      'Sending traffic to a page, offer or product',
      'Supporting a campaign that is running on other channels',
    ],
    image: {
      src: '/images/display-ads-website.jpg',
      alt: 'A desktop monitor showing a website design, with a tablet and a phone displaying the mobile version beside it',
      caption: 'A website on a desktop monitor, a tablet and a phone',
    },
  },
  {
    slug: 'snapchat-ads',
    name: 'Snapchat Ads',
    description: 'Vertical video and image ads, built for the way people use Snapchat.',
    message: "Hi Heph Ads Media, I'm interested in Snapchat Ads.",
    kicker: 'Social',
    lead: 'Full-screen, vertical and built for the way people use Snapchat.',
    body: 'Snapchat ads are vertical video and image ads that appear on a phone screen, where the app is built to be used. The best ones get to the point quickly: a clear visual, a short message and an obvious next step. We shape the creative for the format and target the audience you want to reach.',
    format: 'Vertical video and image ads.',
    placement: 'On Snapchat, full-screen on mobile.',
    fit: [
      'Reaching a younger, mobile-first audience',
      'Promoting something visual: a product, offer or event',
      'Short, direct messages that land in seconds',
    ],
    image: {
      src: '/images/snapchat-ads-phone.jpg',
      alt: 'A phone held upright showing a full-screen vertical story with bold text on a dark background',
      caption: 'A full-screen vertical story on a phone',
    },
  },
  {
    slug: 'search-ads',
    name: 'Search Ads',
    description: 'Appear at the top of search results when people look for what you offer.',
    message: "Hi Heph Ads Media, I'm interested in Search Ads.",
    kicker: 'Online',
    lead: 'Be seen at the exact moment someone searches for what you offer.',
    body: 'Search ads appear at the top of search results when people type in what they are looking for. They reach people who already have a need, not just people who might notice a brand. We set up the ads around the searches that matter to you and send the clicks to the right place: your website, a landing page or your WhatsApp.',
    format: 'Text ads on search results.',
    placement: 'At the top of search results for the words that matter to your business.',
    fit: [
      'Catching demand when people are actively looking',
      'Sending people straight to your site, store or WhatsApp',
      'Products and services people search for by name',
    ],
    image: {
      src: '/images/search-ads-results.jpg',
      alt: 'A phone on a marble surface showing the Google search page with its search bar',
      caption: 'A mobile search page, where search ads sit above the results',
    },
  },
  {
    slug: 'radio-ads',
    name: 'Radio Ads',
    description: 'Voice spots on radio, reaching listeners wherever they are tuned in.',
    message: "Hi Heph Ads Media, I'm interested in Radio Ads.",
    kicker: 'Broadcast',
    lead: "A voice in your audience's ear, wherever they are tuned in.",
    body: 'Radio ads are voice spots written for the ear. Listeners cannot pause the page or click a link while they are driving, cooking or at work, so the message has to be clear the first time: who you are, what you offer and what to do next. We help shape the script and place the spot where your audience is listening.',
    format: 'Recorded voice spots.',
    placement: 'On radio stations and programmes that reach your audience.',
    fit: [
      'Reaching listeners as they go about their day',
      'Repeating a simple message often',
      'Supporting a campaign that is running on other channels',
    ],
    image: {
      src: '/images/radio-ads-studio.jpg',
      alt: 'A broadcast microphone with headphones and a pop filter in a radio studio, with an edit screen behind',
      caption: 'A broadcast microphone in a radio studio',
    },
  },
]

export type ServiceGoal = {
  goal: string
  services: string[]
}

export const SERVICE_GOALS: ServiceGoal[] = [
  {
    goal: 'Launching a product, store or event',
    services: ['digital-display-billboards', 'radio-ads'],
  },
  {
    goal: 'Staying visible in busy public places',
    services: ['digital-display-billboards'],
  },
  {
    goal: 'Reaching people while they browse online',
    services: ['display-ads', 'snapchat-ads'],
  },
  {
    goal: 'Speaking to a young, mobile-first audience',
    services: ['snapchat-ads'],
  },
  {
    goal: 'Catching people at the moment they search',
    services: ['search-ads'],
  },
  {
    goal: 'Being heard on air',
    services: ['radio-ads'],
  },
]

export type Step = {
  number: string
  title: string
  description: string
}

export const STEPS: Step[] = [
  {
    number: '01',
    title: 'Tell us your goal',
    description: 'Message us on WhatsApp with what you want to achieve and who you want to reach.',
  },
  {
    number: '02',
    title: 'We plan',
    description: 'We recommend the channels, placements and creative that fit your goal and your budget.',
  },
  {
    number: '03',
    title: 'We launch',
    description: 'Your campaign goes live on the placements we agreed on.',
  },
  {
    number: '04',
    title: 'We monitor',
    description: 'We keep an eye on how it is running and report back to you.',
  },
]

export type BillboardSpot = {
  id: string
  label: string
  summary: string
  description: string
  goodFor: string[]
  image: ServiceImage
  message: string
}

export const BILLBOARD_SPOTS: BillboardSpot[] = [
  {
    id: 'along-the-road',
    label: 'Along the road',
    summary: 'Main roads and highways.',
    description:
      'Billboards along a main road meet people on their daily route: the same faces passing the same spot again and again. It suits a message that is simple enough to take in at speed.',
    goodFor: [
      'Brands people pass on their daily commute',
      'Campaigns that need to reach beyond one street',
    ],
    image: {
      src: '/images/highway-billboards.jpg',
      alt: 'Billboards mounted along the pillars of an elevated highway, with traffic driving underneath',
      caption: 'Billboards along the pillars of an elevated highway',
    },
    message: "Hi Heph Ads Media, I'm interested in billboard advertising along the road.",
  },
  {
    id: 'at-the-junction',
    label: 'At the junction',
    summary: 'Where traffic slows down.',
    description:
      'Junctions slow traffic down. A board at a busy stop gets a few extra seconds of attention, and a lit face keeps it readable after dark.',
    goodFor: ['Local offers, openings and events', 'One clear message with time to land'],
    image: {
      src: '/images/roadside-billboard-night.jpg',
      alt: 'Illuminated billboards at a busy junction at night, with traffic light trails passing below',
      caption: 'Illuminated billboards at a busy junction after dark',
    },
    message: "Hi Heph Ads Media, I'm interested in billboard advertising at a busy junction.",
  },
  {
    id: 'on-the-high-street',
    label: 'On the high street',
    summary: 'Close to shops and foot traffic.',
    description:
      'Street-level boards and screens sit right where people are shopping, eating and walking. They put your brand in front of a crowd that is already out and about.',
    goodFor: [
      'Shops, restaurants and services nearby',
      'Brands that want to feel part of the neighbourhood',
    ],
    image: {
      src: '/images/digital-screen-night.jpg',
      alt: 'A street-level digital screen above a shopfront on a busy city street at night',
      caption: 'A street-level screen above a shopfront at night',
    },
    message: "Hi Heph Ads Media, I'm interested in a billboard or screen on the high street.",
  },
  {
    id: 'above-the-street',
    label: 'Above the street',
    summary: 'Big, high and seen from afar.',
    description:
      'Rooftop and building-face billboards rise above the traffic and can be spotted from down the road. They give a brand the kind of presence people remember.',
    goodFor: ['Product launches and big brand moments', 'Campaigns built around one bold visual'],
    image: {
      src: '/images/led-billboards-night.jpg',
      alt: 'Large digital billboards stacked on the side of a city building at night',
      caption: 'Digital billboards stacked on a city building at night',
    },
    message: "Hi Heph Ads Media, I'm interested in a billboard high up above the street.",
  },
  {
    id: 'on-a-digital-screen',
    label: 'On a digital screen',
    summary: 'Full motion, day and night.',
    description:
      'Digital display billboards are large LED screens that play full-motion ads. Your message can move, change through the day and stay bright long after sunset.',
    goodFor: ['Campaigns built on motion or video', 'Changing offers through the day'],
    image: {
      src: '/images/curved-led-screen.jpg',
      alt: 'A large curved LED digital billboard wrapping the corner of a city building at night',
      caption: 'A curved LED screen wrapping a city corner at night',
    },
    message: "Hi Heph Ads Media, I'm interested in Digital Display Billboards.",
  },
]

export const BILLBOARD_TICKER = [
  'Along the road',
  'At the junction',
  'On the high street',
  'Above the street',
  'On a digital screen',
  'No scroll to skip',
  'One bold message',
  'Day and night',
] as const
