import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Briefcase, GraduationCap, CheckCircle, XCircle, AlertTriangle, Building2, Sparkles, Target, Award, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { ProgressRing } from '@/components/shared/ProgressRing';
import { SkillBadge } from '@/components/shared/SkillBadge';
import { candidates, companyRecommendations } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function CandidateDetail() {
  const { id } = useParams();
  const candidate = candidates.find(c => c.id === id);

  if (!candidate) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
        <p className="text-xl text-muted-foreground">Candidate not found</p>
        <Link to="/hr/candidates">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Candidates
          </Button>
        </Link>
      </div>
    );
  }

  // Use candidate's score breakdown if available, otherwise use defaults
  const scoreBreakdown = candidate.scoreBreakdown ? [
    { label: 'Skill Match', value: candidate.scoreBreakdown.skillMatch, icon: Target },
    { label: 'Experience Match', value: candidate.scoreBreakdown.experienceMatch, icon: Award },
    { label: 'Education Match', value: candidate.scoreBreakdown.educationMatch, icon: BookOpen },
    { label: 'Certification Match', value: candidate.scoreBreakdown.certificationMatch, icon: CheckCircle },
  ] : [
    { label: 'Resume-JD Match', value: candidate.resumeMatch, icon: Target },
    { label: 'ATS Score', value: candidate.atsScore, icon: Award },
    { label: 'Interview Score', value: candidate.interviewScore, icon: BookOpen },
    { label: 'Skills Assessment', value: Math.round((candidate.resumeMatch + candidate.atsScore) / 2), icon: CheckCircle },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/hr/candidates">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground">{candidate.name}</h1>
          <p className="text-muted-foreground mt-1">Candidate Profile & Evaluation</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Card */}
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-primary-foreground text-3xl font-bold">
                  {candidate.name.charAt(0)}
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">{candidate.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{candidate.email}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-sm font-medium flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      {candidate.role}
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-secondary text-secondary-foreground text-sm flex items-center gap-1">
                      <GraduationCap className="w-3.5 h-3.5" />
                      {candidate.education}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{candidate.experience}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills - Matched & Missing */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Skills Analysis</CardTitle>
              <CardDescription>Matched and missing skills compared to job requirements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Matched Skills */}
              <div>
                <h4 className="text-sm font-medium text-success flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4" />
                  Matched Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {candidate.skills.map((skill) => (
                    <SkillBadge key={skill} skill={skill} variant="success" />
                  ))}
                </div>
              </div>
              
              {/* Missing Skills */}
              {candidate.missingSkills && candidate.missingSkills.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-destructive flex items-center gap-2 mb-2">
                    <XCircle className="w-4 h-4" />
                    Missing Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {candidate.missingSkills.map((skill) => (
                      <SkillBadge key={skill} skill={skill} variant="danger" />
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Explainable Score Breakdown */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Explainable Score Breakdown
              </CardTitle>
              <CardDescription>AI-powered evaluation metrics with transparency</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {scoreBreakdown.map((score) => (
                <div key={score.label} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <score.icon className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">{score.label}</span>
                    </div>
                    <span className={cn(
                      "font-bold text-lg",
                      score.value >= 75 ? "text-success" : 
                      score.value >= 50 ? "text-warning" : 
                      "text-destructive"
                    )}>
                      {score.value}%
                    </span>
                  </div>
                  <Progress 
                    value={score.value} 
                    className={cn(
                      "h-3 rounded-full",
                      score.value >= 75 ? "[&>div]:bg-success" : 
                      score.value >= 50 ? "[&>div]:bg-warning" : 
                      "[&>div]:bg-destructive"
                    )}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Explanation */}
          {candidate.explanation && (
            <Card className="shadow-card bg-accent/5 border-accent/20">
              <CardContent className="py-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">AI Explanation</h3>
                    <p className="text-muted-foreground">{candidate.explanation}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Company Recommendations */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                Company Recommendations
              </CardTitle>
              <CardDescription>Suggested companies based on candidate profile</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-3">
                {companyRecommendations.slice(0, 4).map((company) => (
                  <div 
                    key={company.name}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/30"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{company.logo}</span>
                      <div>
                        <p className="font-medium text-foreground">{company.name}</p>
                        <p className="text-xs text-muted-foreground">{company.focus}</p>
                      </div>
                    </div>
                    <span className={cn(
                      "font-semibold text-sm",
                      company.readiness >= 70 ? "text-success" : 
                      company.readiness >= 50 ? "text-warning" : 
                      "text-destructive"
                    )}>
                      {company.readiness}%
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Final Fit Decision */}
          <Card className={cn(
            "shadow-card border-2",
            candidate.status === 'fit' ? "border-success/30" :
            candidate.status === 'review' ? "border-warning/30" :
            "border-destructive/30"
          )}>
            <CardHeader className="text-center">
              <CardTitle>Final Fit Decision</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center">
                <ProgressRing 
                  progress={candidate.finalFit} 
                  size={140} 
                  strokeWidth={10}
                  label="Final Score"
                />
              </div>
              <div className="flex justify-center">
                <StatusBadge status={candidate.status} size="lg" />
              </div>
              <div className={cn(
                "p-4 rounded-lg text-sm",
                candidate.status === 'fit' ? "bg-success/10" :
                candidate.status === 'review' ? "bg-warning/10" :
                "bg-destructive/10"
              )}>
                <div className="flex items-start gap-2">
                  {candidate.status === 'fit' ? (
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  ) : candidate.status === 'review' ? (
                    <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  )}
                  <p className="text-foreground">{candidate.reasoning}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full gradient-primary text-primary-foreground">
                Schedule Interview
              </Button>
              <Button variant="outline" className="w-full">
                Download Resume
              </Button>
              <Button variant="outline" className="w-full">
                Send Email
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
