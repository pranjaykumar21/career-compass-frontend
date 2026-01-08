import { cn } from '@/lib/utils';
import { CheckCircle, AlertCircle, XCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: 'fit' | 'review' | 'unfit';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export function StatusBadge({ status, size = 'md', showIcon = true }: StatusBadgeProps) {
  const config = {
    fit: {
      label: 'Fit',
      icon: CheckCircle,
      className: 'status-fit',
    },
    review: {
      label: 'Review',
      icon: AlertCircle,
      className: 'status-review',
    },
    unfit: {
      label: 'Unfit',
      icon: XCircle,
      className: 'status-unfit',
    },
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const { label, icon: Icon, className } = config[status];

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full font-medium",
      sizeClasses[size],
      className
    )}>
      {showIcon && <Icon className="w-3.5 h-3.5" />}
      {label}
    </span>
  );
}
