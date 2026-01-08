import { Building2, TrendingUp, Star, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { companyRecommendations } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function CompanyRecommendations() {
  const tiers = {
    beginner: {
      label: 'Beginner-Friendly',
      description: 'Service-based & fresher-friendly companies',
      color: 'text-success',
      bg: 'bg-success/10',
      border: 'border-success/20',
    },
    intermediate: {
      label: 'Intermediate',
      description: 'Product companies with growth opportunities',
      color: 'text-warning',
      bg: 'bg-warning/10',
      border: 'border-warning/20',
    },
    advanced: {
      label: 'Advanced',
      description: 'FAANG & top product-based companies',
      color: 'text-primary',
      bg: 'bg-primary/10',
      border: 'border-primary/20',
    },
  };

  const groupedCompanies = {
    beginner: companyRecommendations.filter(c => c.tier === 'beginner'),
    intermediate: companyRecommendations.filter(c => c.tier === 'intermediate'),
    advanced: companyRecommendations.filter(c => c.tier === 'advanced'),
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Company Recommendations</h1>
        <p className="text-muted-foreground mt-1">Companies matching your current skill level</p>
      </div>

      {/* Summary Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        {Object.entries(tiers).map(([key, tier]) => (
          <Card key={key} className={cn("shadow-card border", tier.border)}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className={cn("text-2xl font-bold", tier.color)}>
                    {groupedCompanies[key as keyof typeof groupedCompanies].length}
                  </p>
                  <p className="text-sm text-muted-foreground">{tier.label}</p>
                </div>
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", tier.bg)}>
                  <Building2 className={cn("w-5 h-5", tier.color)} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Company Tiers */}
      {Object.entries(groupedCompanies).map(([tierKey, companies]) => {
        const tier = tiers[tierKey as keyof typeof tiers];
        return (
          <Card key={tierKey} className="shadow-card">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", tier.bg)}>
                  {tierKey === 'advanced' ? (
                    <Star className={cn("w-5 h-5", tier.color)} />
                  ) : tierKey === 'intermediate' ? (
                    <TrendingUp className={cn("w-5 h-5", tier.color)} />
                  ) : (
                    <Building2 className={cn("w-5 h-5", tier.color)} />
                  )}
                </div>
                <div>
                  <CardTitle className={tier.color}>{tier.label}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {companies.map((company) => (
                  <div
                    key={company.name}
                    className={cn(
                      "p-4 rounded-xl border transition-all hover:shadow-md cursor-pointer group",
                      tier.border,
                      "hover:border-primary/40"
                    )}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{company.logo}</span>
                        <div>
                          <h4 className="font-semibold text-foreground">{company.name}</h4>
                          <p className="text-xs text-muted-foreground">{company.focus}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Readiness</span>
                        <span className={cn("font-medium", tier.color)}>{company.readiness}%</span>
                      </div>
                      <Progress 
                        value={company.readiness} 
                        className={cn(
                          "h-2",
                          tierKey === 'beginner' && "[&>div]:bg-success",
                          tierKey === 'intermediate' && "[&>div]:bg-warning",
                          tierKey === 'advanced' && "[&>div]:bg-primary"
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      })}

      {/* Insight Card */}
      <Card className="shadow-card bg-accent/5 border-accent/20">
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-accent-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">How to Improve Readiness</h3>
              <p className="text-sm text-muted-foreground">
                To increase your readiness for advanced companies like Google and Amazon, focus on:
                <br />• Building end-to-end ML projects with deployment
                <br />• Practicing system design and DSA problems
                <br />• Contributing to open-source ML projects
                <br />• Completing the recommended learning roadmap
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
