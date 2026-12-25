export type ClientLogo = {
  name: string
  src: string
  width: number
  height: number
  /** Optical height so wordmarks and emblems sit at a similar visual weight. */
  heightClass: string
}

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'Airtel', src: '/images/clients/airtel.svg', width: 726, height: 730, heightClass: 'h-11 sm:h-14' },
  { name: 'Cadbury', src: '/images/clients/cadbury.png', width: 236, height: 96, heightClass: 'h-8 sm:h-10' },
  { name: 'Jumia', src: '/images/clients/jumia.png', width: 87, height: 96, heightClass: 'h-9 sm:h-11' },
  { name: 'Wema Bank', src: '/images/clients/wema.png', width: 662, height: 96, heightClass: 'h-7 sm:h-9' },
  { name: 'Onburd', src: '/images/clients/onburd.png', width: 281, height: 96, heightClass: 'h-8 sm:h-10' },
  { name: 'Burger King', src: '/images/clients/burger-king.svg', width: 540, height: 540, heightClass: 'h-10 sm:h-12' },
  { name: 'Wakanow', src: '/images/clients/wakanow.png', width: 365, height: 96, heightClass: 'h-7 sm:h-9' },
  { name: 'Mavin Records', src: '/images/clients/mavin.png', width: 68, height: 96, heightClass: 'h-10 sm:h-12' },
  { name: 'EbonyLife Place', src: '/images/clients/ebonylife.png', width: 209, height: 96, heightClass: 'h-9 sm:h-11' },
  { name: 'Suzuki', src: '/images/clients/suzuki.svg', width: 353, height: 69, heightClass: 'h-6 sm:h-8' },
  { name: 'Wrkman', src: '/images/clients/wrkman.png', width: 568, height: 96, heightClass: 'h-7 sm:h-9' },
]
