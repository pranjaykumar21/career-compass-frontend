import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, 
  FileText, 
  MessageSquare, 
  BarChart3, 
  Target, 
  Map, 
  Building2, 
  LayoutDashboard,
  User,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface AppLayoutProps {
  children: ReactNode;
}

const candidateNavItems = [
  { path: '/candidate/resume', icon: FileText, label: 'Resume' },
  { path: '/candidate/screening', icon: MessageSquare, label: 'AI Screening' },
  { path: '/candidate/skill-gap', icon: Target, label: 'Skill Gap & Roadmap' },
  { path: '/candidate/career', icon: BarChart3, label: 'Career Match' },
  { path: '/candidate/companies', icon: Building2, label: 'Companies' },
];

const hrNavItems = [
  { path: '/hr/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/hr/screening', icon: Sparkles, label: 'Quick Screening' },
  { path: '/hr/candidates', icon: Users, label: 'Candidates' },
  { path: '/hr/analytics', icon: BarChart3, label: 'Analytics' },
];

export function AppLayout({ children }: AppLayoutProps) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  
  const isHR = location.pathname.startsWith('/hr');
  const navItems = isHR ? hrNavItems : candidateNavItems;
  const currentRole = isHR ? 'HR Admin' : 'Candidate';

  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed left-0 top-0 h-full bg-sidebar text-sidebar-foreground transition-all duration-300 z-50 flex flex-col",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {/* Logo */}
        <div className="p-4 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            {!collapsed && (
              <div className="animate-fade-in">
                <h1 className="font-bold text-lg text-sidebar-foreground">TalentAI</h1>
                <p className="text-xs text-sidebar-foreground/60">HR Intelligence</p>
              </div>
            )}
          </Link>
        </div>

        {/* Role Badge */}
        <div className={cn("px-4 py-3", collapsed && "px-2")}>
          <div className={cn(
            "rounded-lg bg-sidebar-accent p-3 transition-all",
            collapsed && "p-2"
          )}>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-sidebar-primary" />
              {!collapsed && (
                <span className="text-sm font-medium text-sidebar-foreground animate-fade-in">{currentRole}</span>
              )}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                  isActive 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md" 
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  collapsed && "justify-center px-2"
                )}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && (
                  <span className="text-sm font-medium animate-fade-in">{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Role Switcher */}
        <div className="p-3 border-t border-sidebar-border">
          <Link
            to={isHR ? '/candidate/resume' : '/hr/dashboard'}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg bg-sidebar-accent/50 hover:bg-sidebar-accent transition-all",
              collapsed && "justify-center px-2"
            )}
          >
            {isHR ? <User className="w-5 h-5" /> : <Users className="w-5 h-5" />}
            {!collapsed && (
              <span className="text-sm font-medium animate-fade-in">
                Switch to {isHR ? 'Candidate' : 'HR'}
              </span>
            )}
          </Link>
        </div>

        {/* Collapse Button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300",
        collapsed ? "ml-16" : "ml-64"
      )}>
        <div className="p-6 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
