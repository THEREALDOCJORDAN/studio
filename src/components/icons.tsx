import { Loader2, type LucideProps } from 'lucide-react';

import { cn } from '@/lib/utils';

export const Icons = {
  spinner: ({ className, ...props }: LucideProps) => (
    <Loader2 className={cn('animate-spin', className)} {...props} />
  ),
};
