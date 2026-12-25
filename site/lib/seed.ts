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
      'Open Properties, press Add Property, enter the name and press Save.',
    ],
  },
  {
    slug: 'add-your-rooms', title: 'Add your rooms', intro: 'Set up each floor with its rooms and rent.',
    steps: [
      'Open Floors And Rooms and press Add Floor.',
      'Choose the property and enter a floor name.',
      'Press Add Unit for each room, then enter its number and monthly rent.',
      'Press Create Floor.',
    ],
  },
  {
    slug: 'move-a-tenant-in', title: 'Move a tenant in', intro: 'Give a free room to a new tenant.',
    steps: [
      'Open Floors And Rooms, find a free room and press Assign Tenant.',
      'Enter the tenant’s name, phone number and move-in date.',
      'Set the status to Active.',
      'Add a deposit, a photo or ID documents if you have them.',
      'Press Assign Tenant.',
    ],
  },
  {
    slug: 'collect-monthly-rent', title: 'Collect monthly rent', intro: 'Add charges, take payment and give a receipt.',
    steps: [
      'Open Revenue & Expense and press Record Income.',
      'Find the tenant. Overdue and Pending show who has not paid.',
      'Press Add Charge to add costs such as water and electricity.',
      'Press Checkout & Pay to record the payment.',
      'Press View Receipt to see or print the receipt.',
    ],
  },
  {
    slug: 'read-your-report', title: 'Read your report', intro: 'See what you earned and what you spent.',
    steps: [
      'Open Revenue & Expense to see income, expenses and net profit for the month.',
      'Use the arrows to move between months.',
      'Press Reports & Exports to open the income statement.',
      'Choose a month, or keep All Months, then press Print.',
    ],
  },
];
