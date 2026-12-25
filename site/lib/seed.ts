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
      'Open Floors And Rooms, open a floor and press the green icon beside a free room.',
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
      'Press the purple icon to see or print the receipt.',
    ],
  },
  {
    slug: 'read-your-report', title: 'Read your report', intro: 'See what you earned and what you spent.',
    steps: [
      'Open Revenue & Expense to see income, expenses and net profit for the month.',
      'Use the arrows to move between months.',
      'Press the blue icon to open Reports & Exports.',
      'Press the download button, then choose the PDF or print.',
    ],
  },
];
