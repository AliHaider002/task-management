import { Home, Settings, UserPen } from 'lucide-react';

export const navigationItems = [
  { name: 'Dashboard', icon: Home, active: true, link: '/' },
  { name: 'Tasks', icon: UserPen, active: false, link: '/tasks' },
];
export const bottomItems = [{ name: 'Settings', icon: Settings, link: '/settings' }];
