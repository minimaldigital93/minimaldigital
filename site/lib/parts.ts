// The order an owner meets the guides in, from registering to a tenant leaving.
export const parts = [
  { key: 'start', slugs: ['getting-started', 'save-on-iphone', 'save-on-android'] },
  { key: 'setup', slugs: ['add-your-building', 'add-your-rooms', 'move-a-tenant-in'] },
  { key: 'monthly', slugs: ['collect-monthly-rent', 'record-expenses', 'read-your-report'] },
  { key: 'leave', slugs: ['move-a-tenant-out'] },
] as const;
