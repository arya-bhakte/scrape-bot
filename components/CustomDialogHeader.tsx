'use client';

import { DialogTitle, DialogHeader } from '@/components/ui/dialog';
import { LucideIcon } from 'lucide-react';
import classNames from 'classnames';
import { Separator } from '@/components/ui/separator';

interface Props {
  title?: string;
  subTitle?: string;
  icon?: LucideIcon;

  iconClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

function CustomDialogHeader(props: Props) {
  return (
    <DialogHeader className='py-6'>
      <DialogTitle asChild>
        <div className='flex flex-col items-center gap-2 mb-2'>
          {props.icon && (
            <props.icon
              size={30}
              className={classNames('stroke-primary', props.iconClassName)}
            />
          )}
          {props.title && (
            <p
              className={classNames(
                'text-xl text-primary',
                props.titleClassName
              )}
            >
              {props.title}
            </p>
          )}
          {props.subTitle && (
            <p
              className={classNames(
                'text-sm text-muted-foreground',
                props.subtitleClassName
              )}
            >
              {props.subTitle}
            </p>
          )}
        </div>
      </DialogTitle>
      <Separator />
    </DialogHeader>
  );
}

export default CustomDialogHeader;
