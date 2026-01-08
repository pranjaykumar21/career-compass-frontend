import { Link } from 'react-router-dom';
import { Sparkles, Users, FileText, BarChart3, Target, Map, Building2, ChevronRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Index() {
  const features = [
    {
      icon: FileText,
      title: 'AI Resume Parsing',
      description: 'Automatically extract skills, experience, and education from resumes',
    },
    {
      icon: Target,
      title: 'Skill Gap Analysis',
      description: 'Identify missing skills and prioritize learning paths',
    },
    {
      icon: BarChart3,
      title: 'Career Matching',
      description: 'AI-powered role recommendations based on your profile',
    },
    {
      icon: Map,
      title: 'Learning Roadmap',
      description: 'Personalized learning paths to bridge skill gaps',
    },
    {
      icon: Building2,
      title: 'Company Matching',
      description: 'Get recommendations for companies matching your level',
    },
    {
      icon: Users,
      title: 'HR Dashboard',
      description: 'Comprehensive candidate screening and analytics',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Candidates Screened' },
    { value: '85%', label: 'Accuracy Rate' },
    { value: '50+', label: 'Companies Using' },
    { value: '3x', label: 'Faster Hiring' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary-foreground/90">AI-Powered HR Intelligence</span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
                Smarter Hiring with
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  AI-Powered Screening
                </span>
              </h1>
              <p className="max-w-2xl mx-auto text-lg text-primary-foreground/70">
                Transform your hiring process with intelligent resume screening, skill gap analysis, 
                and career recommendations powered by advanced AI.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/candidate/resume">
                <Button size="lg" className="gradient-primary text-primary-foreground shadow-glow px-8">
                  I am a Candidate
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/hr/dashboard">
                <Button size="lg" variant="outline" className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 px-8">
                  HR Dashboard
                  <Users className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12 border-t border-primary-foreground/10 max-w-3xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-bold text-primary-foreground">{stat.value}</p>
                  <p className="text-sm text-primary-foreground/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground">Powerful Features</h2>
          <p className="text-muted-foreground mt-2">Everything you need for intelligent HR screening</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="shadow-card hover:shadow-card-hover transition-all group">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center group-hover:shadow-glow transition-shadow">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{feature.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <Card className="shadow-card gradient-card overflow-hidden">
          <CardContent className="p-8 sm:p-12">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="space-y-4 text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Ready to transform your hiring?</h2>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Free to start
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 text-success" />
                    No credit card
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Instant setup
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/candidate/resume">
                  <Button size="lg" className="gradient-primary text-primary-foreground shadow-glow">
                    Get Started Now
                  </Button>
                </Link>
                <Link to="/hr/dashboard">
                  <Button size="lg" variant="outline">
                    View HR Demo
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">TalentAI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 TalentAI. AI-Powered HR Screening Platform.
          </p>
        </div>
      </footer>
    </div>
  );
}
