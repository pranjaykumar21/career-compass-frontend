import { cn } from '@/lib/utils';

interface SkillBadgeProps {
  skill: string;
  level?: number;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export function SkillBadge({ skill, level, variant = 'default', size = 'md' }: SkillBadgeProps) {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const variantClasses = {
    default: 'bg-primary/10 text-primary border border-primary/20',
    success: 'bg-success/10 text-success border border-success/20',
    warning: 'bg-warning/10 text-warning border border-warning/20',
    danger: 'bg-destructive/10 text-destructive border border-destructive/20',
    outline: 'bg-transparent border border-border text-foreground',
  };

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full font-medium transition-all hover:scale-105",
      sizeClasses[size],
      variantClasses[variant]
    )}>
      {skill}
      {level !== undefined && (
        <span className="text-xs opacity-70">({level}%)</span>
      )}
    </span>
  );
}
