import { Target, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { SkillBadge } from '@/components/shared/SkillBadge';
import { skillGapAnalysis, candidateSkills } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function SkillAnalysis() {
  const presentSkills = skillGapAnalysis.filter(s => s.status === 'present');
  const missingSkills = skillGapAnalysis.filter(s => s.status === 'missing');
  
  const criticalMissing = missingSkills.filter(s => s.severity === 'critical');
  const moderateMissing = missingSkills.filter(s => s.severity === 'moderate');
  const minorMissing = missingSkills.filter(s => s.severity === 'minor');

  const overallScore = Math.round(
    (presentSkills.length / skillGapAnalysis.length) * 100
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Skill Gap Analysis</h1>
        <p className="text-muted-foreground mt-1">Compare your skills with role requirements</p>
      </div>

      {/* Overview Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{presentSkills.length}</p>
                <p className="text-sm text-muted-foreground">Matched Skills</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{missingSkills.length}</p>
                <p className="text-sm text-muted-foreground">Missing Skills</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{overallScore}%</p>
                <p className="text-sm text-muted-foreground">Skill Match</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Your Skills */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success" />
              Your Skills
            </CardTitle>
            <CardDescription>Skills detected from your resume</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {candidateSkills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-foreground">{skill.name}</span>
                  <span className="text-muted-foreground">{skill.level}%</span>
                </div>
                <Progress 
                  value={skill.level} 
                  className={cn(
                    "h-2",
                    skill.level >= 75 ? "[&>div]:bg-success" : 
                    skill.level >= 50 ? "[&>div]:bg-warning" : 
                    "[&>div]:bg-destructive"
                  )}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Skill Comparison */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Skills vs Requirements
            </CardTitle>
            <CardDescription>Required skills for ML Intern position</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {skillGapAnalysis.map((skill) => (
              <div key={skill.skill} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    {skill.status === 'present' ? (
                      <CheckCircle className="w-4 h-4 text-success" />
                    ) : (
                      <XCircle className="w-4 h-4 text-destructive" />
                    )}
                    <span className="font-medium text-foreground">{skill.skill}</span>
                  </div>
                  <div className="text-muted-foreground">
                    {skill.currentLevel}% / {skill.requiredLevel}%
                  </div>
                </div>
                <div className="relative h-2 rounded-full bg-muted overflow-hidden">
                  <div 
                    className="absolute h-full bg-muted-foreground/30 rounded-full"
                    style={{ width: `${skill.requiredLevel}%` }}
                  />
                  <div 
                    className={cn(
                      "absolute h-full rounded-full transition-all",
                      skill.status === 'present' ? "bg-success" : "bg-destructive"
                    )}
                    style={{ width: `${skill.currentLevel}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Missing Skills by Severity */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-warning" />
            Missing Skills by Priority
          </CardTitle>
          <CardDescription>Focus on critical skills first for maximum impact</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Critical */}
            {criticalMissing.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-destructive/10 text-destructive border border-destructive/20">
                    Critical
                  </span>
                  <span className="text-sm text-muted-foreground">High priority - Required for role</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {criticalMissing.map((skill) => (
                    <SkillBadge key={skill.skill} skill={skill.skill} variant="danger" />
                  ))}
                </div>
              </div>
            )}

            {/* Moderate */}
            {moderateMissing.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-warning/10 text-warning border border-warning/20">
                    Moderate
                  </span>
                  <span className="text-sm text-muted-foreground">Medium priority - Strongly recommended</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {moderateMissing.map((skill) => (
                    <SkillBadge key={skill.skill} skill={skill.skill} variant="warning" />
                  ))}
                </div>
              </div>
            )}

            {/* Minor */}
            {minorMissing.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-muted text-muted-foreground border border-border">
                    Minor
                  </span>
                  <span className="text-sm text-muted-foreground">Nice to have - Will strengthen profile</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {minorMissing.map((skill) => (
                    <SkillBadge key={skill.skill} skill={skill.skill} variant="outline" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
