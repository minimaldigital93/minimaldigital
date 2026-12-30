// Every fixed word on the site, in both languages. Guide text lives in the database.
// Khmer button names follow AMS in Khmer (lang/km/messages.php in the AMS code).
export const langs = ['en', 'km'] as const;
export type Lang = (typeof langs)[number];

const en = {
  products: 'Products', about: 'About', contact: 'Contact', pricing: 'Pricing', guides: 'Guides', guidesLead: 'From registering to a tenant moving out, one part at a time.', partOf: 'Part {n} of {all}', next: 'Next: ',
  parts: { start: 'Start', setup: 'Set up', monthly: 'Every month', leave: 'When a tenant leaves' },
  phone: 'Phone:', telegram: 'Telegram:', email: 'Email:', place: 'Phnom Penh, Cambodia',
  siteDescription: 'Software, made simple. minimaldigital is the maker of AMS, apartment management software.',
  heroTitle: 'Software, made simple.', amsWhat: 'Apartment management', viewAms: 'View AMS',
  amsSolves: 'Rent kept in notebooks and chats is easy to lose track of. AMS keeps every room, tenant, bill and payment in one place, so you always know who has paid and what you earned.',
  amsFor: 'For owners of rental rooms and apartments.', trioAlt: 'AMS dashboard on a computer, a tablet and a phone',
  phoneAlt: 'AMS dashboard on a phone',
  amsTitle: 'AMS, apartment management',
  amsDescription: 'Apartment management, made simple. Rooms, tenants, bills and payments in one app, in Khmer and English.',
  amsLead: 'Apartment management, made simple.', buyAms: 'Buy AMS',
  does: ['Rooms and tenants', 'Bills and payments', 'Income and expenses', 'Khmer and English'],
  productsDescription: 'Products by minimaldigital. AMS is apartment management software for rooms, tenants, bills and payments.',
  aboutTitle: 'Creative systems for Cambodian business.',
  aboutDescription: 'minimaldigital is a Cambodian team with experience in the private and public sectors, developing creative systems that support Cambodian businesses.',
  aboutText: [
    ['Founder and team', 'minimaldigital was established in Cambodia by its founder and a Cambodian team. Together they bring professional experience from both the private and the public sector.'],
    ['Approach', 'Experience in both sectors informs our method. We first study how an organisation works, identify the problem to be solved, and then design a system that makes the work simpler.'],
    ['Purpose', 'Our purpose is to develop creative systems that support Cambodian businesses. AMS, our apartment management software, puts this purpose into practice.'],
  ],
  aboutLink: 'See AMS, our apartment app',
  price: {
    title: 'Pricing', period: 'Billing period', monthly: 'Monthly', yearly: 'Yearly', rooms: 'Up to {n} rooms',
    month: '{p} a month', year: '{p} a year', buy: 'Buy', khqr: 'Pay with KHQR from any Cambodian banking app that supports it.',
  },
  play: { play: 'Play', pause: 'Pause', again: 'Play again', example: 'Animated example: ', previous: 'Previous screen', next: 'Next screen', screens: 'AMS screens', device: 'Show AMS on' },
  devices: { desktop: 'Desktop', tablet: 'Tablet', phone: 'Phone' },
  welcome: { title: 'New product launch', skip: 'Skip' },
  screens: {
    all: ['Every device', 'AMS dashboard on a computer, a tablet and a phone'],
    login: ['Sign in', 'AMS sign-in page with the Phnom Penh skyline'],
    dash: ['Dashboard', 'AMS dashboard with who has paid, income, expense and profit'],
    rooms: ['Rooms', 'AMS floors and rooms, showing which rooms are free'],
    tenants: ['Tenants', 'AMS tenant list grouped by floor'],
    bills: ['Payments', 'AMS billing and payments for each tenant this month'],
    rev: ['Income', 'AMS income and expense breakdown for the month'],
    cal: ['Calendar', 'AMS calendar showing money in and out by day'],
    report: ['Reports', 'AMS financial report for the year'],
  },
};
export type Text = typeof en;

const km: Text = {
  products: 'ផលិតផល', about: 'អំពីយើង', contact: 'ទំនាក់ទំនង', pricing: 'តម្លៃ', guides: 'របៀបប្រើ', guidesLead: 'ពីការចុះឈ្មោះ រហូតដល់អ្នកជួលចាកចេញ ម្តងមួយផ្នែក។', partOf: 'ផ្នែកទី {n} នៃ {all}', next: 'បន្ទាប់៖ ',
  parts: { start: 'ចាប់ផ្តើម', setup: 'រៀបចំ', monthly: 'រៀងរាល់ខែ', leave: 'ពេលអ្នកជួលចាកចេញ' },
  phone: 'ទូរស័ព្ទ៖', telegram: 'តេឡេក្រាម៖', email: 'អ៊ីមែល៖', place: 'ភ្នំពេញ កម្ពុជា',
  siteDescription: 'កម្មវិធីងាយស្រួលប្រើ។ minimaldigital ជាអ្នកបង្កើត AMS កម្មវិធីគ្រប់គ្រងបន្ទប់ជួល។',
  heroTitle: 'កម្មវិធីងាយស្រួលប្រើ។', amsWhat: 'គ្រប់គ្រងបន្ទប់ជួល', viewAms: 'មើល AMS',
  amsSolves: 'ការកត់ត្រាថ្លៃជួលក្នុងសៀវភៅ និងសារ ងាយនឹងភ្លេច ឬច្រឡំ។ AMS រក្សាទុកបន្ទប់ អ្នកជួល វិក្កយបត្រ និងការទូទាត់ទាំងអស់នៅកន្លែងតែមួយ ដូច្នេះអ្នកដឹងជានិច្ចថាអ្នកណាបានបង់ និងចំណូលបានប៉ុន្មាន។',
  amsFor: 'សម្រាប់ម្ចាស់បន្ទប់ជួល និងផ្ទះជួល។', trioAlt: 'ផ្ទាំងគ្រប់គ្រង AMS លើកុំព្យូទ័រ ថេប្លេត និងទូរស័ព្ទ',
  phoneAlt: 'ផ្ទាំងគ្រប់គ្រង AMS លើទូរស័ព្ទ',
  amsTitle: 'AMS កម្មវិធីគ្រប់គ្រងបន្ទប់ជួល',
  amsDescription: 'គ្រប់គ្រងបន្ទប់ជួលបានងាយស្រួល។ បន្ទប់ អ្នកជួល វិក្កយបត្រ និងការទូទាត់ ក្នុងកម្មវិធីតែមួយ ជាភាសាខ្មែរ និងអង់គ្លេស។',
  amsLead: 'គ្រប់គ្រងបន្ទប់ជួលបានងាយស្រួល។', buyAms: 'ទិញ AMS',
  does: ['បន្ទប់ និងអ្នកជួល', 'វិក្កយបត្រ និងការទូទាត់', 'ចំណូល និងចំណាយ', 'ខ្មែរ និងអង់គ្លេស'],
  productsDescription: 'ផលិតផលរបស់ minimaldigital។ AMS ជាកម្មវិធីគ្រប់គ្រងបន្ទប់ជួល អ្នកជួល វិក្កយបត្រ និងការទូទាត់។',
  aboutTitle: 'ប្រព័ន្ធប្រកបដោយភាពច្នៃ⁠ប្រឌិត សម្រាប់អាជីវ⁠កម្មកម្ពុជា។',
  aboutDescription: 'minimaldigital ជាក្រុមការងារកម្ពុជាដែលមានបទពិសោធន៍ទាំងក្នុងវិស័យឯកជន និងវិស័យសាធារណៈ ហើយអភិវឌ្ឍប្រព័ន្ធប្រកបដោយភាពច្នៃប្រឌិត ដើម្បីគាំទ្រអាជីវកម្មកម្ពុជា។',
  aboutText: [
    ['ស្ថាបនិក និងក្រុមការងារ', 'minimaldigital ត្រូវបានបង្កើតឡើងនៅកម្ពុជា ដោយស្ថាបនិក និងក្រុមការងារកម្ពុជា ដែលមានបទពិសោធន៍វិជ្ជាជីវៈទាំងក្នុងវិស័យឯកជន និងវិស័យសាធារណៈ។'],
    ['វិធីសាស្ត្រ', 'បទពិសោធន៍ក្នុងវិស័យទាំងពីរ ជាមូលដ្ឋាននៃវិធីសាស្ត្ររបស់យើង។ យើងសិក្សាពីរបៀបដែលស្ថាប័នដំណើរការ កំណត់បញ្ហាដែលត្រូវដោះស្រាយ រួចរចនាប្រព័ន្ធដែលធ្វើឲ្យការងារកាន់តែងាយស្រួល។'],
    ['គោលបំណង', 'គោលបំណងរបស់យើង គឺអភិវឌ្ឍប្រព័ន្ធប្រកបដោយភាពច្នៃ⁠ប្រឌិត ដើម្បីគាំទ្រអាជីវ⁠កម្មកម្ពុជា។ AMS ជាកម្មវិធីគ្រប់គ្រងបន្ទប់ជួល ដែលអនុវត្តគោលបំណងនេះ។'],
  ],
  aboutLink: 'មើល AMS កម្មវិធីគ្រប់គ្រងបន្ទប់ជួល',
  price: {
    title: 'តម្លៃ', period: 'រយៈពេលបង់ប្រាក់', monthly: 'ប្រចាំខែ', yearly: 'ប្រចាំឆ្នាំ', rooms: 'រហូតដល់ {n} បន្ទប់',
    month: '{p} ក្នុងមួយខែ', year: '{p} ក្នុងមួយឆ្នាំ', buy: 'ទិញ', khqr: 'បង់ប្រាក់តាម KHQR ពីកម្មវិធីធនាគារនៅកម្ពុជាដែលគាំទ្រ KHQR។',
  },
  play: { play: 'ចាក់', pause: 'ផ្អាក', again: 'ចាក់ម្តងទៀត', example: 'ឧទាហរណ៍មានចលនា៖ ', previous: 'អេក្រង់មុន', next: 'អេក្រង់បន្ទាប់', screens: 'អេក្រង់ AMS', device: 'បង្ហាញ AMS លើ' },
  devices: { desktop: 'កុំព្យូទ័រ', tablet: 'ថេប្លេត', phone: 'ទូរស័ព្ទ' },
  welcome: { title: 'បើកដំណើរការផលិតផលថ្មី', skip: 'រំលង' },
  screens: {
    all: ['គ្រប់ឧបករណ៍', 'ផ្ទាំងគ្រប់គ្រង AMS លើកុំព្យូទ័រ ថេប្លេត និងទូរស័ព្ទ'],
    login: ['ចូលគណនី', 'ទំព័រចូលគណនី AMS ជាមួយទេសភាពភ្នំពេញ'],
    dash: ['ផ្ទាំងគ្រប់គ្រង', 'ផ្ទាំងគ្រប់គ្រង AMS បង្ហាញអ្នកដែលបានបង់ ចំណូល ចំណាយ និងប្រាក់ចំណេញ'],
    rooms: ['បន្ទប់', 'ជាន់ និងបន្ទប់ក្នុង AMS បង្ហាញបន្ទប់ទំនេរ'],
    tenants: ['អ្នកជួល', 'បញ្ជីអ្នកជួលក្នុង AMS តាមជាន់'],
    bills: ['ការទូទាត់', 'ការទូទាត់របស់អ្នកជួលម្នាក់ៗក្នុងខែនេះ'],
    rev: ['ចំណូល', 'ចំណូល និងចំណាយប្រចាំខែក្នុង AMS'],
    cal: ['ប្រតិទិន', 'ប្រតិទិន AMS បង្ហាញប្រាក់ចូល និងចេញតាមថ្ងៃ'],
    report: ['របាយការណ៍', 'របាយការណ៍ហិរញ្ញវត្ថុប្រចាំឆ្នាំក្នុង AMS'],
  },
};

const text: Record<Lang, Text> = { en, km };
export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);
export const textFor = (lang: Lang) => text[lang];

/** English pages keep their short addresses; Khmer pages sit under /km. */
export const at = (lang: Lang, path: string) => (lang === 'en' ? path : `/km${path === '/' ? '' : path.replace(/^\/#/, '#')}`);

/** Tells search engines about both versions of a page. */
export const alternates = (lang: Lang, path: string) => ({
  canonical: at(lang, path),
  languages: { en: path, km: at('km', path), 'x-default': path },
});

/** Reads the language from the address. next.config.ts sends every address here. */
export async function langOf(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  return isLang(lang) ? lang : 'en';
}
