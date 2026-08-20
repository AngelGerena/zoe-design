/**
 * EN / HT string table.
 *
 * ⚠ The Haitian Creole below is a first pass and MUST be reviewed by a native
 * speaker before launch. Machine-shaped Kreyòl reads stiff and the audience
 * will notice immediately.
 */
export type Locale = 'en' | 'ht'

export const LOCALES: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ht', label: 'KR' },
]

export const strings = {
  'nav.new':          { en: 'New',            ht: 'Nouvo' },
  'nav.shop':         { en: 'Shop',           ht: 'Boutik' },
  'nav.collections':  { en: 'Collections',    ht: 'Koleksyon' },
  'nav.custom':       { en: 'Custom',         ht: 'Sou Kòmand' },
  'nav.studio':       { en: 'Studio',         ht: 'Atelye' },
  'nav.search':       { en: 'Search',         ht: 'Chèche' },
  'nav.bag':          { en: 'Bag',            ht: 'Sak' },
  'nav.menu':         { en: 'Menu',           ht: 'Meni' },

  'hero.cta':         { en: 'Shop the Drop',  ht: 'Achte Koleksyon an' },
  'hero.secondary':   { en: 'See the Work',   ht: 'Gade Travay la' },

  'shop.title':       { en: 'Latest Work',    ht: 'Dènye Travay' },
  'shop.viewAll':     { en: 'View All',       ht: 'Gade Tout' },
  'shop.empty':       { en: 'Nothing here yet. Check back soon.',
                        ht: 'Poko gen anyen isit la. Tounen byento.' },
  'shop.madeToOrder': { en: 'Made to Order',  ht: 'Fèt Sou Kòmand' },
  'shop.oneOfOne':    { en: 'One of One',     ht: 'Sèl Grenn' },
  'shop.soldOut':     { en: 'Sold Out',       ht: 'Fini' },
  'shop.leadTime':    { en: 'Ships in about {n} days',
                        ht: 'Voye nan anviwon {n} jou' },

  'ship.fl':          { en: 'Florida Flat Rate',        ht: 'Pri fiks Florid' },
  'ship.us':          { en: 'Nationwide Flat Rate',     ht: 'Pri fiks nan tout peyi a' },
  'ship.pickup':      { en: 'Local Pickup',             ht: 'Vin chèche li' },

  'commission.title': { en: 'Request Custom Work',      ht: 'Mande yon Travay Sou Kòmand' },
  'commission.name':  { en: 'Your name',                ht: 'Non ou' },
  'commission.email': { en: 'Email',                    ht: 'Imèl' },
  'commission.phone': { en: 'Phone (optional)',         ht: 'Telefòn (opsyonèl)' },
  'commission.item':  { en: 'What are we painting?',    ht: 'Kisa n ap penn?' },
  'commission.brief': { en: 'Describe what you want',   ht: 'Dekri sa ou vle a' },
  'commission.send':  { en: 'Send Request',             ht: 'Voye Demann lan' },
  'commission.sent':  { en: 'Got it. We will get back to you shortly.',
                        ht: 'Nou resevwa l. N ap reponn ou byento.' },

  'order.title':      { en: 'Order Status',             ht: 'Estati Kòmand' },
  'order.notFound':   { en: 'We could not find that order.',
                        ht: 'Nou pa jwenn kòmand sa a.' },

  'footer.shop':      { en: 'Shop',    ht: 'Boutik' },
  'footer.help':      { en: 'Help',    ht: 'Èd' },
  'footer.studio':    { en: 'Studio',  ht: 'Atelye' },
  'footer.follow':    { en: 'Follow',  ht: 'Swiv Nou' },
  'footer.rights':    { en: 'All rights reserved.', ht: 'Tout dwa rezève.' },

  'common.loading':   { en: 'Loading',  ht: 'Ap chaje' },
  'common.error':     { en: 'Something went wrong.', ht: 'Gen yon pwoblèm ki rive.' },
  'common.retry':     { en: 'Try again', ht: 'Eseye ankò' },
  'common.back':      { en: 'Back',      ht: 'Retounen' },
} as const

export type StringKey = keyof typeof strings
