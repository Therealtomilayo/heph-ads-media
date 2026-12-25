import { SERVICES, type Service } from '@/lib/site'

export const ABOUT_TICKER = [
  'Think first',
  'Then advertise',
  'Goal first',
  'Then the channel',
  'One clear message',
  'Right place, right time',
  'Launch, then watch',
] as const

export type Belief = {
  title: string
  description: string
}

export const BELIEFS: Belief[] = [
  {
    title: 'The goal comes first',
    description:
      'Before we talk about screens, banners or airtime, we get clear on what the ad should do. A launch, a busy shop, a phone that rings: the goal decides the channel, not the other way round.',
  },
  {
    title: 'One clear message',
    description:
      'A billboard gets a glance. A radio spot gets one listen. A search ad gets a line or two. We shape the message for the space it has, so it lands the first time.',
  },
  {
    title: 'Right place, right time',
    description:
      'Some people are stuck in traffic. Some are scrolling in bed. Some are searching for your name. The same brand can meet all of them, in a different way in each place.',
  },
  {
    title: 'Stay on it after launch',
    description:
      'Going live is the start line, not the finish. We keep watch on how the campaign is running and report back, so you know what is working and what should change.',
  },
]

export const BRIEF_GOALS = [
  {
    id: 'notice',
    label: 'Notice us',
    hint: 'Launching something, or getting the name out.',
  },
  {
    id: 'visit',
    label: 'Come and see us',
    hint: 'Bringing people to a shop, office or event.',
  },
  {
    id: 'search',
    label: 'Find us when they search',
    hint: 'People are already looking for what you offer.',
  },
  {
    id: 'remember',
    label: 'Keep us top of mind',
    hint: 'Staying in front of people as they go about their day.',
  },
] as const

export type BriefGoal = (typeof BRIEF_GOALS)[number]
export type BriefGoalId = BriefGoal['id']

export const BRIEF_PLACES = [
  {
    id: 'street',
    label: 'On the street',
    hint: 'Roads, junctions and busy public places.',
    message: 'On the street',
  },
  {
    id: 'online',
    label: 'Online',
    hint: 'Websites, apps and social feeds.',
    message: 'Online, across websites, apps and social feeds',
  },
  {
    id: 'air',
    label: 'On the radio',
    hint: 'Stations and programmes they listen to.',
    message: 'On the radio',
  },
  {
    id: 'anywhere',
    label: 'Wherever works',
    hint: 'Let the goal choose the channel.',
    message: 'Not sure yet, open to suggestions',
  },
] as const

export type BriefPlace = (typeof BRIEF_PLACES)[number]
export type BriefPlaceId = BriefPlace['id']

const BRIEF_PLANS: Record<BriefGoalId, Record<BriefPlaceId, readonly string[]>> = {
  notice: {
    street: ['digital-display-billboards', 'radio-ads'],
    online: ['snapchat-ads', 'display-ads'],
    air: ['radio-ads'],
    anywhere: ['digital-display-billboards', 'snapchat-ads'],
  },
  visit: {
    street: ['digital-display-billboards'],
    online: ['display-ads', 'search-ads'],
    air: ['radio-ads'],
    anywhere: ['digital-display-billboards', 'display-ads'],
  },
  search: {
    street: ['search-ads', 'digital-display-billboards'],
    online: ['search-ads'],
    air: ['search-ads', 'radio-ads'],
    anywhere: ['search-ads'],
  },
  remember: {
    street: ['digital-display-billboards'],
    online: ['display-ads', 'snapchat-ads'],
    air: ['radio-ads'],
    anywhere: ['digital-display-billboards', 'display-ads'],
  },
}

export function getBriefChannels(goalId: BriefGoalId, placeId: BriefPlaceId): Service[] {
  return BRIEF_PLANS[goalId][placeId]
    .map((slug) => SERVICES.find((service) => service.slug === slug))
    .filter((service): service is Service => Boolean(service))
}

export function getBriefMessage(goal: BriefGoal, place: BriefPlace, channels: Service[]): string {
  const names = channels.map((channel) => channel.name)
  const channelList =
    names.length > 1
      ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
      : (names[0] ?? 'whatever you recommend')

  return `Hi Heph Ads Media, I'd like help planning a campaign. My goal: ${goal.label}. Where I want to reach people: ${place.message}. Starting point from the site: ${channelList}.`
}
