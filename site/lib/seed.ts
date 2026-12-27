// Starting content. It is copied into the database on first run only.
export const settings = {
  // Each contact line stays hidden while its value is empty.
  contact_email: '',
  contact_phone: '',
  telegram_url: '',
  ams_url: 'https://ams.minimaldigital.dev',
};

// Prices in US cents. They must match the plans in AMS.
export const plans = [
  { slug: 'starter', name: 'Starter', rooms: 10, monthly: 299, yearly: 2900 },
  { slug: 'basic', name: 'Basic', rooms: 20, monthly: 599, yearly: 5900 },
  { slug: 'growth', name: 'Growth', rooms: 40, monthly: 999, yearly: 9900 },
  { slug: 'business', name: 'Business', rooms: 80, monthly: 1699, yearly: 16900 },
];

export const guides = [
  {
    slug: 'getting-started', title: 'Getting started', intro: 'Buy a plan and add your first building.',
    steps: [
      'Choose a plan on the pricing list and press Buy.',
      'Enter your name, phone number and a password, then press Continue to payment.',
      'Scan the KHQR code with your banking app to pay.',
      'Sign in with your phone number and password.',
      'Open Properties, press +, enter the name and press Save.',
    ],
  },
  {
    slug: 'add-your-rooms', title: 'Add your rooms', intro: 'Set up each floor with its rooms and rent.',
    steps: [
      'Open Floors And Rooms and press +.',
      'Enter a floor name.',
      'Enter each room’s number and monthly rent, then press +.',
      'Press Create Floor.',
    ],
  },
  {
    slug: 'move-a-tenant-in', title: 'Move a tenant in', intro: 'Give a free room to a new tenant.',
    steps: [
      'Open Floors And Rooms, open a floor and press the green + beside a free room.',
      'Enter the tenant’s name and phone number. A photo and ID are optional.',
      'Set the move-in date, the deposit and the contract term.',
      'Press Assign Tenant.',
    ],
  },
  {
    slug: 'collect-monthly-rent', title: 'Collect monthly rent', intro: 'Add charges, take payment and give a receipt.',
    steps: [
      'Open Revenue & Expense and press the green icon.',
      'Press Overdue to see who has not paid, then open a floor to find the tenant.',
      'Press + to add charges such as water and electricity.',
      'Press the green icon, check the amount and press Confirm Payment.',
      'Press the receipt icon to see or print the receipt.',
    ],
  },
  {
    slug: 'read-your-report', title: 'Read your report', intro: 'See what you earned and what you spent.',
    steps: [
      'Open Revenue & Expense to see income, expenses and net profit for the month.',
      'Use the arrows to move between months.',
      'Press the chart icon to open Reports & Exports.',
      'Press the download button, then choose the PDF or print.',
    ],
  },
];

// The same guides in Khmer. Button names are the ones AMS shows in Khmer; a few are still English there.
export const guidesKm: Record<string, { title: string; intro: string; steps: string[] }> = {
  'getting-started': {
    title: 'ចាប់ផ្តើម', intro: 'ទិញគម្រោង និងបន្ថែមអគារដំបូងរបស់អ្នក។',
    steps: [
      'ជ្រើសរើសគម្រោងក្នុងបញ្ជីតម្លៃ ហើយចុច «ទិញ»។',
      'បញ្ចូលឈ្មោះ លេខទូរស័ព្ទ និងពាក្យសម្ងាត់ រួចចុច «Continue to payment»។',
      'ស្កេនកូដ KHQR ដោយកម្មវិធីធនាគាររបស់អ្នក ដើម្បីបង់ប្រាក់។',
      'ចូលគណនីដោយប្រើលេខទូរស័ព្ទ និងពាក្យសម្ងាត់របស់អ្នក។',
      'បើក «អចលនទ្រព្យ» ចុច + បញ្ចូលឈ្មោះ រួចចុច «រក្សាទុក»។',
    ],
  },
  'add-your-rooms': {
    title: 'បន្ថែមបន្ទប់', intro: 'រៀបចំជាន់នីមួយៗ ជាមួយបន្ទប់ និងថ្លៃជួល។',
    steps: [
      'បើក «ជាន់ និងបន្ទប់» ហើយចុច +។',
      'បញ្ចូលឈ្មោះជាន់។',
      'បញ្ចូលលេខបន្ទប់ និងថ្លៃជួលប្រចាំខែ រួចចុច + សម្រាប់បន្ទប់នីមួយៗ។',
      'ចុច «Create Floor» ដើម្បីបង្កើតជាន់។',
    ],
  },
  'move-a-tenant-in': {
    title: 'បញ្ចូលអ្នកជួលថ្មី', intro: 'ផ្តល់បន្ទប់ទំនេរឲ្យអ្នកជួលថ្មី។',
    steps: [
      'បើក «ជាន់ និងបន្ទប់» បើកជាន់មួយ ហើយចុច + ពណ៌បៃតង ក្បែរបន្ទប់ទំនេរ។',
      'បញ្ចូលឈ្មោះ និងលេខទូរស័ព្ទអ្នកជួល។ រូបថត និងអត្តសញ្ញាណប័ណ្ណ មិនចាំបាច់ទេ។',
      'កំណត់ថ្ងៃចូលរស់នៅ ប្រាក់កក់ និងរយៈពេលកិច្ចសន្យា។',
      'ចុច «ផ្តល់បន្ទប់ឲ្យអ្នកជួល»។',
    ],
  },
  'collect-monthly-rent': {
    title: 'ប្រមូលថ្លៃជួលប្រចាំខែ', intro: 'បន្ថែមការគិតថ្លៃ ទទួលប្រាក់ និងចេញបង្កាន់ដៃ។',
    steps: [
      'បើក «ចំណូល និងចំណាយ» ហើយចុចរូបតំណាងពណ៌បៃតង។',
      'ចុច «ហួសកាលកំណត់» ដើម្បីមើលអ្នកដែលមិនទាន់បង់ រួចបើកជាន់ ដើម្បីរកអ្នកជួល។',
      'ចុច + ដើម្បីបន្ថែមការគិតថ្លៃ ដូចជាទឹក និងអគ្គិសនី។',
      'ចុចរូបតំណាងពណ៌បៃតង ពិនិត្យចំនួនទឹកប្រាក់ រួចចុច «បញ្ជាក់ការទូទាត់»។',
      'ចុចរូបតំណាងបង្កាន់ដៃ ដើម្បីមើល ឬបោះពុម្ពបង្កាន់ដៃ។',
    ],
  },
  'read-your-report': {
    title: 'មើលរបាយការណ៍', intro: 'មើលចំណូល និងចំណាយរបស់អ្នក។',
    steps: [
      'បើក «ចំណូល និងចំណាយ» ដើម្បីមើលចំណូល ចំណាយ និងប្រាក់ចំណេញសុទ្ធប្រចាំខែ។',
      'ប្រើសញ្ញាព្រួញ ដើម្បីប្តូរខែ។',
      'ចុចរូបតំណាងក្រាហ្វ ដើម្បីបើក «របាយការណ៍ និងការនាំចេញ»។',
      'ចុចប៊ូតុងទាញយក រួចជ្រើសរើស PDF ឬបោះពុម្ព។',
    ],
  },
};
