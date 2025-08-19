'use client';

import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function NavigationTabs({ workflowId }: { workflowId: string }) {
  const pathname = usePathname();
  const activeValue = pathname.includes('editor') ? 'editor' : 'runs';

  return (
    <Tabs value={activeValue} className='w-[400px] mx-auto'>
      <TabsList className='grid w-full grid-cols-2 justify-center'>
        <TabsTrigger asChild value='editor' className='w-full text-center'>
          <Link href={`/workflow/editor/${workflowId}`}>Editor</Link>
        </TabsTrigger>
        <TabsTrigger asChild value='runs' className='w-full text-center'>
          <Link href={`/workflow/runs/${workflowId}`}>Runs</Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

export default NavigationTabs;
