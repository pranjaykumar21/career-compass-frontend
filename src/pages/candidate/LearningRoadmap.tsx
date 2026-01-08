import { Map, BookOpen, Clock, CheckCircle, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { learningRoadmap } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function LearningRoadmap() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Learning Roadmap</h1>
        <p className="text-muted-foreground mt-1">Personalized learning path to bridge your skill gaps</p>
      </div>

      {/* Progress Overview */}
      <Card className="shadow-card gradient-primary text-primary-foreground">
        <CardContent className="py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary-foreground/10 flex items-center justify-center">
                <Map className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-bold">8-Week Intensive Program</h2>
                <p className="text-primary-foreground/70">Customized for ML Intern preparation</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-center">
              <div>
                <p className="text-3xl font-bold">4</p>
                <p className="text-sm text-primary-foreground/70">Phases</p>
              </div>
              <div>
                <p className="text-3xl font-bold">12</p>
                <p className="text-sm text-primary-foreground/70">Topics</p>
              </div>
              <div>
                <p className="text-3xl font-bold">8</p>
                <p className="text-sm text-primary-foreground/70">Resources</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

        <div className="space-y-6">
          {learningRoadmap.map((phase, index) => (
            <div key={phase.phase} className="relative animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              {/* Timeline Dot */}
              <div className="absolute left-4 w-5 h-5 rounded-full gradient-primary border-4 border-background hidden md:flex items-center justify-center z-10">
                <span className="text-[10px] font-bold text-primary-foreground">{index + 1}</span>
              </div>

              <Card className={cn(
                "shadow-card md:ml-14 transition-all hover:shadow-card-hover",
                index === 0 && "ring-2 ring-primary/20"
              )}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium gradient-primary text-primary-foreground">
                          {phase.phase}
                        </span>
                        {index === 0 && (
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success border border-success/20">
                            Start Here
                          </span>
                        )}
                      </div>
                      <CardTitle className="text-xl">{phase.title}</CardTitle>
                    </div>
                    <Clock className="w-5 h-5 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Topics */}
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-primary" />
                      Topics to Cover
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {phase.topics.map((topic, i) => (
                        <div 
                          key={i} 
                          className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50 text-sm"
                        >
                          <CheckCircle className="w-4 h-4 text-muted-foreground" />
                          <span className="text-foreground">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Resources */}
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                      <ExternalLink className="w-4 h-4 text-accent" />
                      Recommended Resources
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {phase.resources.map((resource, i) => (
                        <a
                          key={i}
                          href="#"
                          className="px-3 py-1.5 rounded-lg bg-accent/10 text-accent text-sm font-medium hover:bg-accent/20 transition-colors flex items-center gap-1"
                        >
                          {resource}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Tips Card */}
      <Card className="shadow-card bg-accent/5 border-accent/20">
        <CardContent className="py-6">
          <h3 className="font-semibold text-foreground mb-3">📌 Study Tips</h3>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-success mt-0.5" />
              <span>Dedicate 2-3 hours daily for consistent progress</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-success mt-0.5" />
              <span>Build mini-projects after each phase to reinforce learning</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-success mt-0.5" />
              <span>Join online communities for peer learning and doubt resolution</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-success mt-0.5" />
              <span>Document your learnings on GitHub for portfolio building</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
