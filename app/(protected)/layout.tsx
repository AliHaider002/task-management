'use client';

import React, { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { AdminSidebar } from '@/lib/ui/global/dashboard-sidebar';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className='h-screen p-4 md:p-5 lg:flex lg:gap-8 lg:p-5'>
      {/* Mobile/Tablet Header with Menu Button */}
      <div className='mb-4 flex items-center justify-between lg:hidden'>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant='outline' size='icon' className='lg:hidden'>
              <Menu className='h-5 w-5' />
              <span className='sr-only'>Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side='left' className='w-[280px] p-0 sm:w-[320px]'>
            <div className='h-full p-5'>
              <AdminSidebar />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sidebar */}
      <div className='hidden lg:block lg:w-[240px] lg:shrink-0 xl:w-[280px]'>
        <div className='h-full bg-white rounded-2xl p-5 shadow-sm border'>
          <AdminSidebar />
        </div>
      </div>

      {/* Main Content */}
      <div className='box-shadow h-[calc(100vh-2rem)] flex-1 overflow-auto rounded-2xl bg-white md:h-[calc(100vh-2.5rem)] lg:rounded-3xl p-[20px]'>
        {children}
      </div>
    </div>
  );
}
