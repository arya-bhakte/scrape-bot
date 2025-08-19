'use client';

import React from 'react';
import Logo from './Logo';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { Button, buttonVariants } from './ui/button';
import { SheetTrigger, Sheet, SheetContent } from './ui/sheet';
import UserAvailableCreditsBadge from './UserAvailableCreditsBadge';
import {
  CoinsIcon,
  HomeIcon,
  Layers2Icon,
  MenuIcon,
  ShieldCheckIcon,
  XIcon,
} from 'lucide-react';

const routes = [
  {
    href: '',
    label: 'Home',
    icon: HomeIcon,
  },
  {
    href: 'workflows',
    label: 'Workflows',
    icon: Layers2Icon,
  },
  {
    href: 'credentials',
    label: 'Credentials',
    icon: ShieldCheckIcon,
  },
  {
    href: 'billing',
    label: 'Billing',
    icon: CoinsIcon,
  },
];

function DesktopSidebar() {
  const pathname = usePathname();
  const activeRoute =
    routes.find(
      (route) => route.href.length > 0 && pathname.includes(route.href)
    ) || routes[0];

  return (
    <div className='hidden relative md:block max-w-[280px] min-w-[280px] h-screen overflow-hidden w-full bg-primary/5 dark:bg-secondary/30 dark:text-foreground text-muted-foreground border-r-2 border-separate'>
      <div className='flex items-center justify-center gap-2 border-separate border-b-[1px] p-4'>
        <Logo />
      </div>
      <div className='p-2'>
        <UserAvailableCreditsBadge />
      </div>
      <div className='flex flex-col p-2'>
        {routes.map((route) => (
          <Link
            href={`/${route.href}`}
            key={route.href}
            className={buttonVariants({
              variant:
                activeRoute.href === route.href
                  ? 'sidebarActiveItem'
                  : 'sidebarItem',
            })}
          >
            <route.icon size={20} />
            {route.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function MobileSidebar() {
  const [isOpen, setOpen] = useState(false);
  const pathname = usePathname();
  const activeRoute =
    routes.find(
      (route) => route.href.length > 0 && pathname.includes(route.href)
    ) || routes[0];

  return (
    <div className='block md:hidden'>
      <Sheet open={isOpen} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant='ghost' size='icon'>
            <MenuIcon />
          </Button>
        </SheetTrigger>
        <SheetContent
          className='w-[280px] sm:w-[320px] space-y-4'
          side={'left'}
        >
          {/* Only include one close button */}
          <div className='flex items-center justify-between border-b pb-2'>
            <Logo />
            <Button
              variant='ghost'
              size='icon'
              onClick={() => setOpen(false)}
              className='h-8 w-8'
            >
              <XIcon size={20} />
            </Button>
          </div>
          <UserAvailableCreditsBadge />
          <div className='flex flex-col gap-1'>
            {routes.map((route) => (
              <Link
                key={route.href}
                href={`/${route.href}`}
                className={buttonVariants({
                  variant:
                    activeRoute.href === route.href
                      ? 'sidebarActiveItem'
                      : 'sidebarItem',
                })}
                onClick={() => setOpen(false)}
              >
                <route.icon size={20} />
                {route.label}
              </Link>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default DesktopSidebar;
