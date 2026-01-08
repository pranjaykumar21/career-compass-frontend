import { Target, CheckCircle, AlertTriangle, XCircle, BookOpen, Clock, ExternalLink, Sparkles, TrendingUp, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { SkillBadge } from '@/components/shared/SkillBadge';
import { ProgressRing } from '@/components/shared/ProgressRing';
import { cn } from '@/lib/utils';

// Enhanced mock data for skill gap analysis
const skillAnalysisData = {
  overallFitScore: 72,
  scoreBreakdown: {
    skillMatch: 68,
    experienceMatch: 75,
    educationMatch: 85,
    certificationMatch: 60,
  },
  matchedSkills: [
    { name: 'Python', proficiency: 85 },
    { name: 'SQL', proficiency: 75 },
    { name: 'Machine Learning', proficiency: 70 },
    { name: 'Pandas', proficiency: 80 },
    { name: 'NumPy', proficiency: 78 },
    { name: 'Statistics', proficiency: 72 },
  ],
  missingSkills: [
    { name: 'Deep Learning', severity: 'critical', requiredLevel: 80 },
    { name: 'PyTorch', severity: 'critical', requiredLevel: 70 },
    { name: 'NLP', severity: 'moderate', requiredLevel: 65 },
    { name: 'Docker', severity: 'moderate', requiredLevel: 60 },
    { name: 'Computer Vision', severity: 'minor', requiredLevel: 50 },
    { name: 'Kubernetes', severity: 'minor', requiredLevel: 40 },
  ],
  explanation: "Your profile shows strong foundations in Python and data analysis. However, the ML Intern role requires hands-on experience with Deep Learning frameworks like PyTorch. Focus on building neural network projects to bridge this gap.",
};

const learningResources = [
  {
    skill: 'Deep Learning',
    severity: 'critical',
    estimatedTime: '4-6 weeks',
    courses: [
      { name: 'Deep Learning Specialization', provider: 'Coursera', url: '#' },
      { name: 'Practical Deep Learning', provider: 'Fast.ai', url: '#' },
    ],
    projects: ['Build a CNN image classifier', 'Create a sentiment analysis model'],
  },
  {
    skill: 'PyTorch',
    severity: 'critical',
    estimatedTime: '3-4 weeks',
    courses: [
      { name: 'PyTorch for Deep Learning', provider: 'Udacity', url: '#' },
      { name: 'Official PyTorch Tutorials', provider: 'PyTorch', url: '#' },
    ],
    projects: ['Implement a neural network from scratch', 'Fine-tune a pretrained model'],
  },
  {
    skill: 'NLP',
    severity: 'moderate',
    estimatedTime: '3-4 weeks',
    courses: [
      { name: 'NLP with Transformers', provider: 'Hugging Face', url: '#' },
      { name: 'NLP Specialization', provider: 'Coursera', url: '#' },
    ],
    projects: ['Build a text classifier', 'Create a chatbot'],
  },
  {
    skill: 'Docker',
    severity: 'moderate',
    estimatedTime: '1-2 weeks',
    courses: [
      { name: 'Docker for Beginners', provider: 'Docker', url: '#' },
      { name: 'Docker Mastery', provider: 'Udemy', url: '#' },
    ],
    projects: ['Containerize an ML model', 'Deploy with Docker Compose'],
  },
];

export default function SkillGapDashboard() {
  const { overallFitScore, scoreBreakdown, matchedSkills, missingSkills, explanation } = skillAnalysisData;
  
  const criticalMissing = missingSkills.filter(s => s.severity === 'critical');
  const moderateMissing = missingSkills.filter(s => s.severity === 'moderate');
  const minorMissing = missingSkills.filter(s => s.severity === 'minor');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Skill Analysis & Learning Path</h1>
        <p className="text-muted-foreground mt-1">Personalized analysis with actionable improvement steps</p>
      </div>

      {/* Overall Score Card */}
      <Card className="shadow-card overflow-hidden">
        <div className="gradient-primary p-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <ProgressRing 
              progress={overallFitScore} 
              size={120} 
              strokeWidth={10}
              label="Fit Score"
              className="text-primary-foreground"
            />
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-primary-foreground">Candidate Fit Score</h2>
              <p className="text-primary-foreground/80 mt-1">
                Your overall compatibility with ML Intern position
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 rounded-lg bg-primary-foreground/10">
                <p className="text-2xl font-bold text-primary-foreground">{matchedSkills.length}</p>
                <p className="text-xs text-primary-foreground/70">Matched</p>
              </div>
              <div className="p-3 rounded-lg bg-primary-foreground/10">
                <p className="text-2xl font-bold text-primary-foreground">{missingSkills.length}</p>
                <p className="text-xs text-primary-foreground/70">To Learn</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Score Breakdown */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Score Breakdown
          </CardTitle>
          <CardDescription>How your profile matches the job requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Skill Match', value: scoreBreakdown.skillMatch, icon: Target },
              { label: 'Experience Match', value: scoreBreakdown.experienceMatch, icon: Award },
              { label: 'Education Match', value: scoreBreakdown.educationMatch, icon: BookOpen },
              { label: 'Certification Match', value: scoreBreakdown.certificationMatch, icon: CheckCircle },
            ].map(item => (
              <div key={item.label} className="p-4 rounded-xl bg-secondary/30 space-y-3">
                <div className="flex items-center gap-2">
                  <item.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className={cn(
                    "text-3xl font-bold",
                    item.value >= 75 ? "text-success" :
                    item.value >= 50 ? "text-warning" :
                    "text-destructive"
                  )}>{item.value}</span>
                  <span className="text-muted-foreground text-sm mb-1">/ 100</span>
                </div>
                <Progress value={item.value} className={cn(
                  "h-2",
                  item.value >= 75 ? "[&>div]:bg-success" :
                  item.value >= 50 ? "[&>div]:bg-warning" :
                  "[&>div]:bg-destructive"
                )} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Explanation */}
      <Card className="shadow-card bg-accent/5 border-accent/20">
        <CardContent className="py-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">AI Analysis Summary</h3>
              <p className="text-muted-foreground">{explanation}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills Comparison */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Matched Skills */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-success">
              <CheckCircle className="w-5 h-5" />
              Your Matched Skills
            </CardTitle>
            <CardDescription>Skills you have that match the job requirements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {matchedSkills.map((skill) => (
              <div key={skill.name} className="flex items-center gap-3 p-3 rounded-lg bg-success/5 border border-success/20">
                <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="font-medium text-foreground">{skill.name}</span>
                    <span className="text-success font-medium">{skill.proficiency}%</span>
                  </div>
                  <Progress value={skill.proficiency} className="h-1.5 [&>div]:bg-success" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Missing Skills */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <XCircle className="w-5 h-5" />
              Skills to Develop
            </CardTitle>
            <CardDescription>Focus on these skills to improve your fit score</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Critical */}
            {criticalMissing.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-destructive/10 text-destructive border border-destructive/20">
                    Critical
                  </span>
                  <span className="text-xs text-muted-foreground">Required for role</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {criticalMissing.map(skill => (
                    <SkillBadge key={skill.name} skill={skill.name} variant="danger" />
                  ))}
                </div>
              </div>
            )}

            {/* Moderate */}
            {moderateMissing.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-warning/10 text-warning border border-warning/20">
                    Moderate
                  </span>
                  <span className="text-xs text-muted-foreground">Strongly recommended</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {moderateMissing.map(skill => (
                    <SkillBadge key={skill.name} skill={skill.name} variant="warning" />
                  ))}
                </div>
              </div>
            )}

            {/* Minor */}
            {minorMissing.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-muted text-muted-foreground border border-border">
                    Nice to Have
                  </span>
                  <span className="text-xs text-muted-foreground">Will strengthen profile</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {minorMissing.map(skill => (
                    <SkillBadge key={skill.name} skill={skill.name} variant="outline" />
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Learning Roadmap Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Your Learning Roadmap</h2>
            <p className="text-muted-foreground">Personalized courses and resources for your missing skills</p>
          </div>
        </div>

        {/* Encouraging Message */}
        <Card className="shadow-card bg-primary/5 border-primary/20">
          <CardContent className="py-4">
            <p className="text-center text-foreground">
              🌟 <span className="font-medium">Great news!</span> With focused learning, you can bridge these skill gaps in{' '}
              <span className="font-bold text-primary">8-12 weeks</span>. Let's build your path to success!
            </p>
          </CardContent>
        </Card>

        {/* Learning Resources Cards */}
        <div className="space-y-4">
          {learningResources.map((resource, index) => (
            <Card key={resource.skill} className="shadow-card animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-xs font-medium",
                      resource.severity === 'critical' ? "bg-destructive/10 text-destructive" :
                      resource.severity === 'moderate' ? "bg-warning/10 text-warning" :
                      "bg-muted text-muted-foreground"
                    )}>
                      {resource.severity}
                    </span>
                    {resource.skill}
                  </CardTitle>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{resource.estimatedTime}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Courses */}
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    Recommended Courses
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {resource.courses.map((course, i) => (
                      <a
                        key={i}
                        href={course.url}
                        className="px-3 py-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors flex items-center gap-2 text-sm"
                      >
                        <span className="text-foreground font-medium">{course.name}</span>
                        <span className="text-muted-foreground text-xs">• {course.provider}</span>
                        <ExternalLink className="w-3 h-3 text-muted-foreground" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Practice Projects */}
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                    <Target className="w-4 h-4 text-accent" />
                    Practice Projects
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {resource.projects.map((project, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1.5 rounded-lg bg-accent/10 text-accent text-sm"
                      >
                        {project}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Tips Card */}
      <Card className="shadow-card bg-success/5 border-success/20">
        <CardContent className="py-6">
          <h3 className="font-semibold text-foreground mb-3">💡 Pro Tips for Faster Learning</h3>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-success mt-0.5" />
              <span>Dedicate 2-3 hours daily for consistent progress</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-success mt-0.5" />
              <span>Build mini-projects after each topic to reinforce learning</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-success mt-0.5" />
              <span>Join online communities for peer learning</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-success mt-0.5" />
              <span>Document your learnings on GitHub for portfolio</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
