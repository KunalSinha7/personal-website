import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TimelineProps extends React.OlHTMLAttributes<HTMLOListElement> {
  showConnector?: boolean;
}

function Timeline({
  className,
  children,
  showConnector = true,
  ...props
}: TimelineProps) {
  return (
    <div className={cn('relative', className)}>
      {showConnector ? <TimelineConnector /> : null}
      <ol className="relative space-y-7 pl-6" {...props}>
        {children}
      </ol>
    </div>
  );
}

function TimelineConnector({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute left-[3px] top-2 bottom-2 w-px bg-white/25',
        className
      )}
      {...props}
    />
  );
}

function TimelineItem({
  className,
  ...props
}: React.LiHTMLAttributes<HTMLLIElement>) {
  return <li className={cn('relative space-y-2', className)} {...props} />;
}

export interface TimelineDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  active?: boolean;
}

function TimelineDot({
  active = false,
  className,
  ...props
}: TimelineDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'absolute -left-6 top-1.5 h-[7px] w-[7px]',
        active ? 'bg-white' : 'bg-[#c8c4bc]',
        className
      )}
      {...props}
    />
  );
}

function TimelineContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('space-y-2', className)} {...props} />;
}

export {
  Timeline,
  TimelineConnector,
  TimelineItem,
  TimelineDot,
  TimelineContent,
};
