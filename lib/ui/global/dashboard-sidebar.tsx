'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { bottomItems, navigationItems } from '@/lib/constants';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';

export function AdminSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeItem, setActiveItem] = useState('');

  // Determine active item based on current pathname
  useEffect(() => {
    const allItems = [...navigationItems, ...bottomItems];

    // Sort items by link length (longest first) to match more specific routes first
    const sortedItems = allItems
      .filter((item) => item.link !== '#') // Exclude placeholder links
      .sort((a, b) => b.link.length - a.link.length);

    const currentItem = sortedItems.find((item) => {
      // Special case for root path
      if (item.link === '/') {
        return pathname === '/';
      }
      // For other paths, check if pathname starts with the item's link
      return pathname.startsWith(item.link);
    });

    if (currentItem) {
      setActiveItem(currentItem.name);
    } else {
      // Default to Dashboard if no match found
      setActiveItem('Dashboard');
    }
  }, [pathname]);

  const handleClick = ({ name, link }: { name: string; link: string }) => {
    router.push(link);
  };

  return (
    <div className='flex h-full w-full flex-col'>
      {/* Header */}
      <div className='flex-1 space-y-[40px]'>
        {/* Navigation Items */}
        <div className='space-y-[8px]'>
          {navigationItems.map((item) => (
            <Button
              key={item.name}
              variant={activeItem === item.name ? 'default' : 'ghost'}
              className={`typography cursor-pointer w-full justify-start gap-[8px] px-[16px] py-[16px] font-[500] text-black ${
                activeItem === item.name ? 'bg-primary/30 hover:bg-primary/10 font-medium' : 'hover:bg-white'
              }`}
              onClick={() => handleClick({ name: item.name, link: item.link })}
            >
              <item.icon className='h-4 w-4 flex-shrink-0' />
              <span className='truncate text-sm'>{item.name}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className='space-y-[40px]'>
        {/* Bottom Navigation */}
        <div className='space-y-[8px]'>
          {bottomItems.map((item) => (
            <Button
              key={item.name}
              variant={activeItem === item.name ? 'default' : 'ghost'}
              className={`cursor-pointer h-10 w-full justify-start gap-3 px-3 text-gray-700 hover:bg-gray-100 ${
                activeItem === item.name ? 'bg-primary hover:bg-primary/70 font-medium' : 'hover:bg-white'
              }`}
              onClick={() => handleClick({ name: item.name, link: item.link })}
            >
              <item.icon className='h-4 w-4 flex-shrink-0' />
              <span className='truncate text-sm'>{item.name}</span>
            </Button>
          ))}
        </div>

        {/* User Profile */}
        {/* <div className='flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-gray-50'>
          <Avatar className='h-8 w-8'>
            <AvatarImage src='/professional-woman-headshot.png' alt='Candice Wu' />
            <AvatarFallback className='bg-gray-200 text-sm text-gray-600'>CW</AvatarFallback>
          </Avatar>
          <div className='min-w-0 flex-1'>
            <p className='truncate text-sm font-medium text-gray-900'>Candice Wu</p>
            <p className='truncate text-xs text-gray-500'>candice@zyfurb.com</p>
          </div>
          <div className='h-1 w-1 rounded-full bg-gray-400'></div>
        </div> */}
      </div>
    </div>
  );
}
