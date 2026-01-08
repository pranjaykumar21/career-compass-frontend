import { TrendingUp, Star, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProgressRing } from '@/components/shared/ProgressRing';
import { careerRecommendations } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function CareerMatch() {
  const sortedRecommendations = [...careerRecommendations].sort((a, b) => b.fit - a.fit);
  const topMatch = sortedRecommendations[0];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Career Role Recommendations</h1>
        <p className="text-muted-foreground mt-1">AI-powered role matching based on your skills</p>
      </div>

      {/* Top Match Banner */}
      <Card className="shadow-card gradient-hero text-primary-foreground overflow-hidden">
        <CardContent className="py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-3 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Star className="w-5 h-5 text-warning" />
                <span className="text-sm font-medium text-primary-foreground/80">Best Match</span>
              </div>
              <h2 className="text-3xl font-bold">{topMatch.role}</h2>
              <p className="text-primary-foreground/70 max-w-md">
                Based on your skills and experience, this role is the best fit for your career path.
              </p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {topMatch.reasons.map((reason, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 rounded-full text-xs bg-primary-foreground/10 border border-primary-foreground/20"
                  >
                    {reason}
                  </span>
                ))}
              </div>
            </div>
            <ProgressRing 
              progress={topMatch.fit} 
              size={140} 
              strokeWidth={10}
              label="Match"
              className="text-primary-foreground"
            />
          </div>
        </CardContent>
      </Card>

      {/* All Recommendations */}
      <div className="grid md:grid-cols-2 gap-6">
        {sortedRecommendations.map((role, index) => (
          <Card 
            key={role.role} 
            className={cn(
              "shadow-card transition-all hover:shadow-card-hover",
              index === 0 && "ring-2 ring-primary/20"
            )}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{role.icon}</span>
                  <div>
                    <CardTitle className="text-lg">{role.role}</CardTitle>
                    <CardDescription>
                      {index === 0 ? 'Recommended' : `Rank #${index + 1}`}
                    </CardDescription>
                  </div>
                </div>
                <ProgressRing 
                  progress={role.fit} 
                  size={70} 
                  strokeWidth={6}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Why this role:</p>
                <ul className="space-y-1.5">
                  {role.reasons.map((reason, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Insights Card */}
      <Card className="shadow-card bg-accent/5 border-accent/20">
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-accent-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Career Insight</h3>
              <p className="text-sm text-muted-foreground">
                Your profile shows strong analytical and programming skills. To increase your match for ML Engineer roles, 
                focus on building deep learning projects and gaining experience with PyTorch or TensorFlow. 
                Consider pursuing the learning roadmap to bridge your skill gaps.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
