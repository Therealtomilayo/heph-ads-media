import { SERVICES } from '@/lib/site'

export const CONTACT_TICKER = [
  'Tell us the goal',
  'Bring the brand',
  'A rough idea is fine',
  'Or send an email',
  'We plan',
  'We launch',
  'We monitor',
  'Think Ads! Think Heph Ads Media!',
] as const

const TOPIC_HINTS: Record<string, string> = {
  'digital-display-billboards': 'LED screens in busy public places.',
  'display-ads': 'Banners across websites and apps.',
  'snapchat-ads': 'Vertical video and image ads on Snapchat.',
  'search-ads': 'Top of search results when people look.',
  'radio-ads': 'Voice spots on stations people listen to.',
}

export type ContactTopic = {
  id: string
  label: string
  hint: string
}

export const CONTACT_TOPICS: ContactTopic[] = [
  ...SERVICES.map((service) => ({
    id: service.slug,
    label: service.name,
    hint: TOPIC_HINTS[service.slug] ?? service.description,
  })),
  {
    id: 'not-sure',
    label: 'Not sure yet',
    hint: "Tell us the goal and we'll recommend a mix.",
  },
]

export type ContactMessageFields = {
  name: string
  brand: string
  topicId: string | null
  details: string
}

export function buildContactMessage({ name, brand, topicId, details }: ContactMessageFields): string {
  const cleanName = name.trim().replace(/\s+/g, ' ')
  const cleanBrand = brand.trim().replace(/\s+/g, ' ')
  const cleanDetails = details.replace(/\n{3,}/g, '\n\n').trim()

  const topic = CONTACT_TOPICS.find((item) => item.id === topicId) ?? null
  const hasName = cleanName.length > 0
  const hasBrand = cleanBrand.length > 0

  const sentences = ['Hi Heph Ads Media,']

  if (hasName) {
    sentences.push(hasBrand ? `I'm ${cleanName} from ${cleanBrand}.` : `I'm ${cleanName}.`)
  }

  if (topic?.id === 'not-sure') {
    sentences.push(
      hasName || !hasBrand
        ? "I'd like help choosing the right channels."
        : `I'd like help choosing the right channels for ${cleanBrand}.`,
    )
  } else if (topic) {
    sentences.push(
      hasName || !hasBrand
        ? `I'm interested in ${topic.label}.`
        : `I'm interested in ${topic.label} for ${cleanBrand}.`,
    )
  } else if (hasName && hasBrand) {
    sentences.push("I'd like to talk about advertising.")
  } else {
    sentences.push(
      hasBrand
        ? `I'd like to talk about advertising for ${cleanBrand}.`
        : "I'd like to talk about advertising for my brand.",
    )
  }

  const message = sentences.join(' ')
  return cleanDetails ? `${message}\n\n${cleanDetails}` : message
}

export type ContactEmailFields = {
  name: string
  email: string
  brand: string
  phone: string
  topicId: string | null
  message: string
}

const cleanLine = (value: string) => value.trim().replace(/\s+/g, ' ')

export function buildInquiryEmail(fields: ContactEmailFields): {
  subject: string
  body: string
} {
  const name = cleanLine(fields.name)
  const email = cleanLine(fields.email)
  const brand = cleanLine(fields.brand)
  const phone = cleanLine(fields.phone)
  const topic = CONTACT_TOPICS.find((item) => item.id === fields.topicId) ?? null
  const from = brand || name

  const subject =
    topic && topic.id !== 'not-sure'
      ? `${topic.label} inquiry from ${from}`
      : `Advertising inquiry from ${from}`

  const lines = [
    'Hi Heph Ads Media,',
    '',
    'I found you on your website and would like to talk about advertising.',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
  ]

  if (brand) lines.push(`Brand or business: ${brand}`)
  if (phone) lines.push(`Phone / WhatsApp: ${phone}`)
  if (topic) {
    lines.push(
      `Interested in: ${
        topic.id === 'not-sure' ? 'Not sure yet, help me choose' : topic.label
      }`,
    )
  }

  lines.push('', 'The details:', fields.message.trim())

  return { subject, body: lines.join('\n') }
}

export function mailtoLink(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export type ContactFaqItem = {
  question: string
  answer: string
}

export const CONTACT_FAQS: ContactFaqItem[] = [
  {
    question: "I don't know which channel I need. Can I still message you?",
    answer:
      "Yes, that's a good place to start. Tell us what the ad should do: launch a product, bring people to a shop, stay in front of customers. We'll recommend the channel or the mix that fits.",
  },
  {
    question: 'What should my first message include?',
    answer:
      "What you're promoting, who you want to reach and what you want people to do next. If you have a date, a location or a budget in mind, add that too. If you don't, send the message anyway and we'll work it out together.",
  },
  {
    question: 'Do I need a finished ad or a design?',
    answer:
      "No. You don't need a script, a finished design or a full plan before you message us. Bring the goal and what you offer, and we'll shape the message and the creative for the channels we choose.",
  },
  {
    question: 'Where do you run campaigns?',
    answer:
      'Heph Ads Media is a Nigerian digital marketing and advertising company. We plan and place campaigns for brands in Nigeria across digital display billboards, websites and apps, Snapchat, search and radio.',
  },
]
