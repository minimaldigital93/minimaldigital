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

// Raise this number after changing any guide text below: the guides in the database are then written again.
// Videos set in the database are kept.
export const guidesVersion = 1;

type GuideText = { title: string; intro: string; steps: [title: string, text: string][] };

// Button names are the ones AMS shows in each language. iPhone and Android menus are only named in English.
export const guides: { slug: string; en: GuideText; km: GuideText }[] = [
  {
    slug: 'getting-started',
    en: {
      title: 'Register and pay', intro: 'Choose a plan, create your account and sign in.',
      steps: [
        ['Choose a plan', 'Pick monthly or yearly, find the plan that fits your number of rooms, then press Buy.'],
        ['Create your account', 'Enter your name, phone number and a password, then press Continue to payment. You will sign in with this phone number.'],
        ['Pay with KHQR', 'Scan the code with your banking app. Keep the page open until it shows that you have paid.'],
        ['Sign in', 'Enter your phone number and password. Tick Remember me on your own phone or computer.'],
      ],
    },
    km: {
      title: 'ចុះឈ្មោះ និងបង់ប្រាក់', intro: 'ជ្រើសរើសគម្រោង បង្កើតគណនី រួចចូលប្រើ។',
      steps: [
        ['ជ្រើសរើសគម្រោង', 'ជ្រើសរើសបង់ប្រចាំខែ ឬប្រចាំឆ្នាំ រកគម្រោងដែលត្រូវនឹងចំនួនបន្ទប់របស់អ្នក រួចចុច «ទិញ»។'],
        ['បង្កើតគណនី', 'បញ្ចូលឈ្មោះ លេខទូរស័ព្ទ និងពាក្យសម្ងាត់ រួចចុច «បន្តទៅការទូទាត់»។ អ្នកនឹងចូលគណនីដោយប្រើលេខទូរស័ព្ទនេះ។'],
        ['បង់ប្រាក់តាម KHQR', 'ស្កេនកូដដោយកម្មវិធីធនាគាររបស់អ្នក។ កុំបិទទំព័រ រហូតដល់ឃើញថាបានបង់ប្រាក់រួច។'],
        ['ចូលគណនី', 'បញ្ចូលលេខទូរស័ព្ទ និងពាក្យសម្ងាត់។ បើប្រើទូរស័ព្ទ ឬកុំព្យូទ័រផ្ទាល់ខ្លួន អ្នកអាចធីក «ចងចាំខ្ញុំ»។'],
      ],
    },
  },
  {
    slug: 'save-on-iphone',
    en: {
      title: 'Save AMS on iPhone', intro: 'Open AMS from your home screen, like an app.',
      steps: [
        ['Open AMS in Safari', 'Go to ams.minimaldigital.dev.'],
        ['Press Share', 'Press ••• beside the address, then Share. On older iPhones, the Share button is already at the bottom.'],
        ['Press Add to Home Screen', 'Scroll down the list if you do not see it.'],
        ['Press Add', 'If you see Open as Web App, keep it on, so AMS opens full screen.'],
        ['Open AMS from its icon', 'AMS is now on your home screen. Sign in once and start.'],
      ],
    },
    km: {
      title: 'រក្សាទុក AMS លើ iPhone', intro: 'បើក AMS ពីអេក្រង់ដើម ដូចកម្មវិធីធម្មតា។',
      steps: [
        ['បើក AMS ក្នុង Safari', 'ចូលទៅ ams.minimaldigital.dev។'],
        ['ចុច Share', 'ចុច ••• ក្បែរអាសយដ្ឋាន រួចចុច Share។ លើ iPhone ជំនាន់ចាស់ ប៊ូតុង Share មាននៅខាងក្រោមស្រាប់។'],
        ['ចុច Add to Home Screen', 'បើមិនឃើញ សូមអូសបញ្ជីចុះក្រោម។'],
        ['ចុច Add', 'បើឃើញ Open as Web App សូមទុកវាឲ្យបើក ដើម្បីឲ្យ AMS បើកពេញអេក្រង់។'],
        ['បើក AMS ពីរូបតំណាង', 'ឥឡូវ AMS មាននៅលើអេក្រង់ដើមហើយ។ ចូលគណនីម្តង រួចចាប់ផ្តើមប្រើ។'],
      ],
    },
  },
  {
    slug: 'save-on-android',
    en: {
      title: 'Save AMS on Android', intro: 'Install AMS from Chrome and open it like an app.',
      steps: [
        ['Open AMS in Chrome', 'Go to ams.minimaldigital.dev.'],
        ['Open the menu', 'Press ⋮ beside the address, then Install and create shortcut. Some phones call it Add to Home screen.'],
        ['Press Install', 'Follow what the phone shows next.'],
        ['Open AMS from its icon', 'Look on your home screen or in your list of apps. Sign in once and start.'],
      ],
    },
    km: {
      title: 'រក្សាទុក AMS លើ Android', intro: 'ដំឡើង AMS ពី Chrome ហើយបើកដូចកម្មវិធីធម្មតា។',
      steps: [
        ['បើក AMS ក្នុង Chrome', 'ចូលទៅ ams.minimaldigital.dev។'],
        ['បើកម៉ឺនុយ', 'ចុច ⋮ ក្បែរអាសយដ្ឋាន រួចចុច Install and create shortcut។ ទូរស័ព្ទខ្លះសរសេរថា Add to Home screen។'],
        ['ចុច Install', 'ធ្វើតាមអ្វីដែលទូរស័ព្ទបង្ហាញបន្ទាប់។'],
        ['បើក AMS ពីរូបតំណាង', 'រកមើលលើអេក្រង់ដើម ឬក្នុងបញ្ជីកម្មវិធី។ ចូលគណនីម្តង រួចចាប់ផ្តើមប្រើ។'],
      ],
    },
  },
  {
    slug: 'add-your-building',
    en: {
      title: 'Add your building', intro: 'Everything in AMS belongs to a building, so add it first.',
      steps: [
        ['Open Properties', 'In the menu, press Property Management, then Properties.'],
        ['Press +', 'The button is at the top right.'],
        ['Enter the name', 'Use the name you and your tenants know. The address is optional.'],
        ['Press Save', 'Your building appears in the list.'],
      ],
    },
    km: {
      title: 'បន្ថែមអគាររបស់អ្នក', intro: 'អ្វីៗក្នុង AMS ស្ថិតក្រោមអគារមួយ ដូច្នេះសូមបន្ថែមអគារជាមុន។',
      steps: [
        ['បើក «អចលនទ្រព្យ»', 'ក្នុងម៉ឺនុយ ចុច «គ្រប់គ្រងអចលនទ្រព្យ» រួចចុច «អចលនទ្រព្យ»។'],
        ['ចុច +', 'ប៊ូតុងនេះនៅខាងលើផ្នែកខាងស្តាំ។'],
        ['បញ្ចូលឈ្មោះ', 'ប្រើឈ្មោះដែលអ្នក និងអ្នកជួលស្គាល់។ អាសយដ្ឋានមិនចាំបាច់ទេ។'],
        ['ចុច «រក្សាទុក»', 'អគាររបស់អ្នកនឹងបង្ហាញក្នុងបញ្ជី។'],
      ],
    },
  },
  {
    slug: 'add-your-rooms',
    en: {
      title: 'Add your rooms', intro: 'Set up each floor with its rooms and rent.',
      steps: [
        ['Open Floors And Rooms', 'In the menu, press Property Management, then Floors And Rooms, then +.'],
        ['Name the floor', 'For example, Floor 4.'],
        ['Add each room', 'Enter the room number and its monthly rent, then press +. Repeat for every room on the floor.'],
        ['Press Create Floor', 'The floor and its rooms are ready for tenants.'],
      ],
    },
    km: {
      title: 'បន្ថែមបន្ទប់', intro: 'រៀបចំជាន់នីមួយៗ ជាមួយបន្ទប់ និងថ្លៃជួល។',
      steps: [
        ['បើក «ជាន់ និងបន្ទប់»', 'ក្នុងម៉ឺនុយ ចុច «គ្រប់គ្រងអចលនទ្រព្យ» «ជាន់ និងបន្ទប់» រួចចុច +។'],
        ['ដាក់ឈ្មោះជាន់', 'ឧទាហរណ៍ ជាន់ទី 4។'],
        ['បន្ថែមបន្ទប់នីមួយៗ', 'បញ្ចូលលេខបន្ទប់ និងថ្លៃជួលប្រចាំខែ រួចចុច +។ ធ្វើដដែលសម្រាប់បន្ទប់ទាំងអស់ក្នុងជាន់នោះ។'],
        ['ចុច «បង្កើតជាន់»', 'ជាន់ និងបន្ទប់រួចរាល់សម្រាប់អ្នកជួលហើយ។'],
      ],
    },
  },
  {
    slug: 'move-a-tenant-in',
    en: {
      title: 'Move a tenant in', intro: 'Give a free room to a new tenant.',
      steps: [
        ['Find a free room', 'Open Floors And Rooms, open a floor and press the green + beside a free room.'],
        ['Enter the tenant', 'Type the name and phone number. A photo and an ID document are optional.'],
        ['Set the stay', 'Choose the move-in date, enter the deposit and pick the contract term.'],
        ['Press Assign Tenant', 'The room is now shown as occupied.'],
      ],
    },
    km: {
      title: 'បញ្ចូលអ្នកជួលថ្មី', intro: 'ផ្តល់បន្ទប់ទំនេរឲ្យអ្នកជួលថ្មី។',
      steps: [
        ['រកបន្ទប់ទំនេរ', 'បើក «ជាន់ និងបន្ទប់» បើកជាន់មួយ ហើយចុច + ពណ៌បៃតង ក្បែរបន្ទប់ទំនេរ។'],
        ['បញ្ចូលអ្នកជួល', 'សរសេរឈ្មោះ និងលេខទូរស័ព្ទ។ រូបថត និងអត្តសញ្ញាណប័ណ្ណ មិនចាំបាច់ទេ។'],
        ['កំណត់ការស្នាក់នៅ', 'ជ្រើសរើសថ្ងៃចូលរស់នៅ បញ្ចូលប្រាក់កក់ និងជ្រើសរើសរយៈពេលកិច្ចសន្យា។'],
        ['ចុច «ផ្តល់បន្ទប់ឲ្យអ្នកជួល»', 'ឥឡូវបន្ទប់បង្ហាញថា កំពុងជួល។'],
      ],
    },
  },
  {
    slug: 'collect-monthly-rent',
    en: {
      title: 'Collect monthly rent', intro: 'Add charges, take payment and give a receipt.',
      steps: [
        ['Open billing', 'Open Revenue & Expense and press the green icon.'],
        ['See who has not paid', 'Press Overdue, then open a floor to find the tenant.'],
        ['Add charges', 'Press + beside the tenant and enter charges such as water and electricity, then press Save.'],
        ['Take the payment', 'Press the green icon, check the amount and press Confirm Payment.'],
        ['Give a receipt', 'Press the receipt icon to see or print it.'],
      ],
    },
    km: {
      title: 'ប្រមូលថ្លៃជួលប្រចាំខែ', intro: 'បន្ថែមការគិតថ្លៃ ទទួលប្រាក់ និងចេញបង្កាន់ដៃ។',
      steps: [
        ['បើកការទូទាត់', 'បើក «ចំណូល និងចំណាយ» ហើយចុចរូបតំណាងពណ៌បៃតង។'],
        ['មើលអ្នកដែលមិនទាន់បង់', 'ចុច «ហួសកាលកំណត់» រួចបើកជាន់ ដើម្បីរកអ្នកជួល។'],
        ['បន្ថែមការគិតថ្លៃ', 'ចុច + ក្បែរអ្នកជួល បញ្ចូលការគិតថ្លៃ ដូចជាទឹក និងអគ្គិសនី រួចចុច «រក្សាទុក»។'],
        ['ទទួលប្រាក់', 'ចុចរូបតំណាងពណ៌បៃតង ពិនិត្យចំនួនទឹកប្រាក់ រួចចុច «បញ្ជាក់ការទូទាត់»។'],
        ['ចេញបង្កាន់ដៃ', 'ចុចរូបតំណាងបង្កាន់ដៃ ដើម្បីមើល ឬបោះពុម្ព។'],
      ],
    },
  },
  {
    slug: 'record-expenses',
    en: {
      title: 'Record your expenses', intro: 'Write down what you spend, so your profit is right.',
      steps: [
        ['Open Record Expense', 'Open Revenue & Expense and press the red icon.'],
        ['Press +', 'The red button is at the top right.'],
        ['Fill in the expense', 'Enter a name, choose a category, then enter the amount and date. You can attach a photo of the bill.'],
        ['Save it', 'Press the orange + button. The expense is counted in this month.'],
      ],
    },
    km: {
      title: 'កត់ត្រាចំណាយ', intro: 'កត់ត្រាអ្វីដែលអ្នកចំណាយ ដើម្បីឲ្យប្រាក់ចំណេញត្រឹមត្រូវ។',
      steps: [
        ['បើក «កត់ត្រាចំណាយ»', 'បើក «ចំណូល និងចំណាយ» ហើយចុចរូបតំណាងពណ៌ក្រហម។'],
        ['ចុច +', 'ប៊ូតុងពណ៌ក្រហម នៅខាងលើផ្នែកខាងស្តាំ។'],
        ['បំពេញចំណាយ', 'បញ្ចូលឈ្មោះ ជ្រើសរើសប្រភេទ រួចបញ្ចូលចំនួនទឹកប្រាក់ និងកាលបរិច្ឆេទ។ អ្នកអាចភ្ជាប់រូបថតវិក្កយបត្រ។'],
        ['រក្សាទុក', 'ចុចប៊ូតុង + ពណ៌ទឹកក្រូច។ ចំណាយនេះត្រូវបានគិតក្នុងខែនេះ។'],
      ],
    },
  },
  {
    slug: 'read-your-report',
    en: {
      title: 'Read your report', intro: 'See what you earned and what you spent.',
      steps: [
        ['See this month', 'Open Revenue & Expense to see income, expenses and net profit.'],
        ['Look at another month', 'Use the arrows beside the month.'],
        ['Open the full report', 'Press the chart icon to open Reports & Exports.'],
        ['Save or print it', 'Press the download button, then choose the PDF or print.'],
      ],
    },
    km: {
      title: 'មើលរបាយការណ៍', intro: 'មើលចំណូល និងចំណាយរបស់អ្នក។',
      steps: [
        ['មើលខែនេះ', 'បើក «ចំណូល និងចំណាយ» ដើម្បីមើលចំណូល ចំណាយ និងប្រាក់ចំណេញសុទ្ធ។'],
        ['មើលខែផ្សេង', 'ប្រើសញ្ញាព្រួញក្បែរខែ។'],
        ['បើករបាយការណ៍ពេញ', 'ចុចរូបតំណាងក្រាហ្វ ដើម្បីបើក «របាយការណ៍ និងការនាំចេញ»។'],
        ['រក្សាទុក ឬបោះពុម្ព', 'ចុចប៊ូតុងទាញយក រួចជ្រើសរើស PDF ឬបោះពុម្ព។'],
      ],
    },
  },
  {
    slug: 'move-a-tenant-out',
    en: {
      title: 'Move a tenant out', intro: 'Settle the last bill and free the room.',
      steps: [
        ['Find the tenant', 'Open Active Tenants, open the floor and press the eye icon beside the tenant.'],
        ['Press Process Leave', 'It is at the bottom of the tenant’s page.'],
        ['Check the date and rent', 'Set the day the tenant leaves and look at any unpaid rent.'],
        ['Decide on the deposit', 'Return it, or use it as the last month’s rent.'],
        ['Confirm', 'Check the total, press Process Leave & Archive, then Confirm & Archive. This cannot be undone. The tenant’s record stays in Archived Tenants.'],
      ],
    },
    km: {
      title: 'អ្នកជួលចាកចេញ', intro: 'ទូទាត់លើកចុងក្រោយ និងធ្វើឲ្យបន្ទប់ទំនេរ។',
      steps: [
        ['រកអ្នកជួល', 'បើក «អ្នកជួលសកម្ម» បើកជាន់ ហើយចុចរូបភ្នែក ក្បែរអ្នកជួល។'],
        ['ចុច «ដំណើរការចាកចេញ»', 'ប៊ូតុងនេះនៅខាងក្រោមទំព័ររបស់អ្នកជួល។'],
        ['ពិនិត្យថ្ងៃ និងថ្លៃជួល', 'កំណត់ថ្ងៃដែលអ្នកជួលចាកចេញ ហើយមើលថ្លៃជួលដែលមិនទាន់បង់។'],
        ['សម្រេចលើប្រាក់កក់', 'សងប្រាក់កក់វិញ ឬប្រើជាថ្លៃជួលខែចុងក្រោយ។'],
        ['បញ្ជាក់', 'ពិនិត្យចំនួនសរុប ចុច «ដំណើរការចាកចេញ និងទុកក្នុងប័ណ្ណសារ» រួចបញ្ជាក់។ សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។ កំណត់ត្រាអ្នកជួលនៅតែមានក្នុង «អ្នកជួលទុកក្នុងប័ណ្ណសារ»។'],
      ],
    },
  },
];
