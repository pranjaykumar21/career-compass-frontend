import { useState } from 'react';
import { Upload, FileText, Users, CheckCircle, XCircle, Eye, ThumbsUp, ThumbsDown, ChevronRight, ArrowRight, Briefcase } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { ProgressRing } from '@/components/shared/ProgressRing';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface CandidateResult {
  id: string;
  name: string;
  email: string;
  fitScore: number;
  skillMatch: number;
  experienceMatch: number;
  educationMatch: number;
  certificationMatch: number;
  matchedSkills: string[];
  missingSkills: string[];
  explanation: string;
  status: 'shortlisted' | 'rejected' | 'pending';
}

const mockResults: CandidateResult[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    fitScore: 85,
    skillMatch: 88,
    experienceMatch: 82,
    educationMatch: 90,
    certificationMatch: 75,
    matchedSkills: ['Python', 'TensorFlow', 'Machine Learning', 'Pandas', 'NumPy'],
    missingSkills: ['Docker', 'Kubernetes'],
    explanation: 'Strong candidate with excellent ML skills and relevant project experience. Lacks containerization knowledge which can be trained.',
    status: 'pending',
  },
  {
    id: '2',
    name: 'Rahul Verma',
    email: 'rahul.verma@email.com',
    fitScore: 72,
    skillMatch: 70,
    experienceMatch: 68,
    educationMatch: 85,
    certificationMatch: 65,
    matchedSkills: ['Python', 'SQL', 'Data Analysis'],
    missingSkills: ['TensorFlow', 'PyTorch', 'Deep Learning', 'NLP'],
    explanation: 'Good analytical foundation but lacks core ML/DL skills required for the role. Consider for Data Analyst position instead.',
    status: 'pending',
  },
  {
    id: '3',
    name: 'Ananya Patel',
    email: 'ananya.patel@email.com',
    fitScore: 91,
    skillMatch: 92,
    experienceMatch: 88,
    educationMatch: 95,
    certificationMatch: 90,
    matchedSkills: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'NLP', 'Computer Vision'],
    missingSkills: [],
    explanation: 'Exceptional candidate with comprehensive ML skills and multiple relevant certifications. Highly recommended for immediate interview.',
    status: 'pending',
  },
  {
    id: '4',
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    fitScore: 48,
    skillMatch: 45,
    experienceMatch: 40,
    educationMatch: 60,
    certificationMatch: 35,
    matchedSkills: ['Python', 'Basic Statistics'],
    missingSkills: ['TensorFlow', 'PyTorch', 'Deep Learning', 'Machine Learning', 'NLP', 'Docker'],
    explanation: 'Candidate lacks majority of required skills. Significant upskilling needed before consideration. Not recommended for this role.',
    status: 'pending',
  },
];

export default function ScreeningFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [jobDescription, setJobDescription] = useState<File | null>(null);
  const [resumes, setResumes] = useState<File[]>([]);
  const [candidates, setCandidates] = useState<CandidateResult[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateResult | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  const handleJDUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setJobDescription(file);
    }
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setResumes(files);
  };

  const processResumes = () => {
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
      setCandidates(mockResults.sort((a, b) => b.fitScore - a.fitScore));
      setIsProcessing(false);
      setCurrentStep(3);
    }, 2000);
  };

  const handleShortlist = (id: string) => {
    setCandidates(prev => prev.map(c => 
      c.id === id ? { ...c, status: 'shortlisted' as const } : c
    ));
  };

  const handleReject = (id: string) => {
    setCandidates(prev => prev.map(c => 
      c.id === id ? { ...c, status: 'rejected' as const } : c
    ));
  };

  const viewDetails = (candidate: CandidateResult) => {
    setSelectedCandidate(candidate);
    setShowDetailDialog(true);
  };

  const steps = [
    { number: 1, title: 'Upload Job Description', icon: FileText },
    { number: 2, title: 'Upload Resumes', icon: Upload },
    { number: 3, title: 'View Results', icon: Users },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Quick Screening</h1>
        <p className="text-muted-foreground mt-1">Simple 3-step resume screening workflow</p>
      </div>

      {/* Steps Progress */}
      <Card className="shadow-card">
        <CardContent className="py-6">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-all",
                    currentStep >= step.number 
                      ? "gradient-primary text-primary-foreground" 
                      : "bg-muted text-muted-foreground"
                  )}>
                    {currentStep > step.number ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-6 h-6" />
                    )}
                  </div>
                  <span className={cn(
                    "text-sm mt-2 font-medium",
                    currentStep >= step.number ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <ChevronRight className={cn(
                    "w-8 h-8 mx-4",
                    currentStep > step.number ? "text-primary" : "text-muted-foreground/30"
                  )} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      {currentStep === 1 && (
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Step 1: Upload Job Description
            </CardTitle>
            <CardDescription>Upload the job description document to match against resumes</CardDescription>
          </CardHeader>
          <CardContent>
            <div 
              className={cn(
                "border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer",
                jobDescription 
                  ? "border-success bg-success/5" 
                  : "border-muted-foreground/30 hover:border-primary/50 hover:bg-primary/5"
              )}
              onClick={() => document.getElementById('jd-upload')?.click()}
            >
              <input
                id="jd-upload"
                type="file"
                accept=".pdf,.docx,.doc,.txt"
                onChange={handleJDUpload}
                className="hidden"
              />
              {jobDescription ? (
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-success" />
                  </div>
                  <p className="font-medium text-foreground">{jobDescription.name}</p>
                  <p className="text-sm text-muted-foreground">Click to replace</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
                    <FileText className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="font-medium text-foreground">Click to upload Job Description</p>
                  <p className="text-sm text-muted-foreground">PDF, DOCX, or TXT files accepted</p>
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <Button 
                onClick={() => setCurrentStep(2)}
                disabled={!jobDescription}
                className="gradient-primary text-primary-foreground"
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 2 && (
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5 text-primary" />
              Step 2: Upload Resumes
            </CardTitle>
            <CardDescription>Upload multiple candidate resumes for batch processing</CardDescription>
          </CardHeader>
          <CardContent>
            <div 
              className={cn(
                "border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer",
                resumes.length > 0 
                  ? "border-success bg-success/5" 
                  : "border-muted-foreground/30 hover:border-primary/50 hover:bg-primary/5"
              )}
              onClick={() => document.getElementById('resume-upload')?.click()}
            >
              <input
                id="resume-upload"
                type="file"
                accept=".pdf,.docx,.doc"
                multiple
                onChange={handleResumeUpload}
                className="hidden"
              />
              {resumes.length > 0 ? (
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-success" />
                  </div>
                  <p className="font-medium text-foreground">{resumes.length} resumes uploaded</p>
                  <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
                    {resumes.slice(0, 3).map((file, i) => (
                      <span key={i} className="px-2 py-1 rounded bg-muted text-xs text-muted-foreground">
                        {file.name}
                      </span>
                    ))}
                    {resumes.length > 3 && (
                      <span className="px-2 py-1 rounded bg-muted text-xs text-muted-foreground">
                        +{resumes.length - 3} more
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">Click to add more</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center">
                    <Upload className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="font-medium text-foreground">Click to upload Resumes</p>
                  <p className="text-sm text-muted-foreground">Select multiple PDF or DOCX files</p>
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-between">
              <Button variant="outline" onClick={() => setCurrentStep(1)}>
                Back
              </Button>
              <Button 
                onClick={processResumes}
                disabled={resumes.length === 0 || isProcessing}
                className="gradient-primary text-primary-foreground"
              >
                {isProcessing ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Processing...
                  </>
                ) : (
                  <>
                    Process Resumes
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 3 && (
        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="grid sm:grid-cols-4 gap-4">
            <Card className="shadow-card">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-foreground">{candidates.length}</p>
                  <p className="text-sm text-muted-foreground">Total Candidates</p>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-card">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-success">{candidates.filter(c => c.status === 'shortlisted').length}</p>
                  <p className="text-sm text-muted-foreground">Shortlisted</p>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-card">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-destructive">{candidates.filter(c => c.status === 'rejected').length}</p>
                  <p className="text-sm text-muted-foreground">Rejected</p>
                </div>
              </CardContent>
            </Card>
            <Card className="shadow-card">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-warning">{candidates.filter(c => c.status === 'pending').length}</p>
                  <p className="text-sm text-muted-foreground">Pending</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Ranked Candidate List */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Ranked Candidates
              </CardTitle>
              <CardDescription>Sorted by fit score (highest first)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {candidates.map((candidate, index) => (
                <div 
                  key={candidate.id}
                  className={cn(
                    "p-4 rounded-xl border transition-all",
                    candidate.status === 'shortlisted' ? "bg-success/5 border-success/30" :
                    candidate.status === 'rejected' ? "bg-destructive/5 border-destructive/30" :
                    "bg-secondary/30 border-border hover:bg-secondary/50"
                  )}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Rank & Basic Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg",
                        index === 0 ? "bg-yellow-500 text-white" :
                        index === 1 ? "bg-gray-400 text-white" :
                        index === 2 ? "bg-amber-600 text-white" :
                        "bg-muted text-muted-foreground"
                      )}>
                        #{index + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{candidate.name}</p>
                        <p className="text-sm text-muted-foreground">{candidate.email}</p>
                      </div>
                    </div>

                    {/* Fit Score */}
                    <div className="flex items-center gap-3">
                      <ProgressRing progress={candidate.fitScore} size={60} strokeWidth={5} />
                      <div className="text-left">
                        <p className="text-sm text-muted-foreground">Fit Score</p>
                        <p className={cn(
                          "font-bold",
                          candidate.fitScore >= 75 ? "text-success" :
                          candidate.fitScore >= 50 ? "text-warning" :
                          "text-destructive"
                        )}>
                          {candidate.fitScore}%
                        </p>
                      </div>
                    </div>

                    {/* Quick Skill Summary */}
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">Skills Match</p>
                      <div className="flex flex-wrap gap-1">
                        {candidate.matchedSkills.slice(0, 3).map(skill => (
                          <span key={skill} className="px-2 py-0.5 rounded bg-success/10 text-success text-xs">
                            {skill}
                          </span>
                        ))}
                        {candidate.missingSkills.slice(0, 2).map(skill => (
                          <span key={skill} className="px-2 py-0.5 rounded bg-destructive/10 text-destructive text-xs">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => viewDetails(candidate)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Details
                      </Button>
                      {candidate.status === 'pending' ? (
                        <>
                          <Button 
                            size="sm"
                            className="bg-success hover:bg-success/90 text-white"
                            onClick={() => handleShortlist(candidate.id)}
                          >
                            <ThumbsUp className="w-4 h-4 mr-1" />
                            Shortlist
                          </Button>
                          <Button 
                            size="sm"
                            variant="destructive"
                            onClick={() => handleReject(candidate.id)}
                          >
                            <ThumbsDown className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </>
                      ) : (
                        <span className={cn(
                          "px-3 py-1.5 rounded-lg text-sm font-medium",
                          candidate.status === 'shortlisted' ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                        )}>
                          {candidate.status === 'shortlisted' ? '✓ Shortlisted' : '✗ Rejected'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Start Over Button */}
          <div className="flex justify-center">
            <Button variant="outline" onClick={() => {
              setCurrentStep(1);
              setJobDescription(null);
              setResumes([]);
              setCandidates([]);
            }}>
              Start New Screening
            </Button>
          </div>
        </div>
      )}

      {/* Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Candidate Score Breakdown</DialogTitle>
            <DialogDescription>
              Detailed explainable AI scoring for {selectedCandidate?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedCandidate && (
            <div className="space-y-6 py-4">
              {/* Overall Score */}
              <div className="flex items-center gap-6 p-4 rounded-xl bg-secondary/30">
                <ProgressRing progress={selectedCandidate.fitScore} size={80} strokeWidth={6} label="Fit Score" />
                <div>
                  <h3 className="font-semibold text-lg text-foreground">{selectedCandidate.name}</h3>
                  <p className="text-muted-foreground">{selectedCandidate.email}</p>
                </div>
              </div>

              {/* Score Breakdown */}
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Score Breakdown</h4>
                {[
                  { label: 'Skill Match', value: selectedCandidate.skillMatch },
                  { label: 'Experience Match', value: selectedCandidate.experienceMatch },
                  { label: 'Education Match', value: selectedCandidate.educationMatch },
                  { label: 'Certification Match', value: selectedCandidate.certificationMatch },
                ].map(item => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className={cn(
                        "font-medium",
                        item.value >= 75 ? "text-success" :
                        item.value >= 50 ? "text-warning" :
                        "text-destructive"
                      )}>{item.value}%</span>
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

              {/* Skills */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-success flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Matched Skills
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedCandidate.matchedSkills.map(skill => (
                      <span key={skill} className="px-2 py-1 rounded bg-success/10 text-success text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-destructive flex items-center gap-2">
                    <XCircle className="w-4 h-4" />
                    Missing Skills
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedCandidate.missingSkills.length > 0 ? (
                      selectedCandidate.missingSkills.map(skill => (
                        <span key={skill} className="px-2 py-1 rounded bg-destructive/10 text-destructive text-sm">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-muted-foreground text-sm">No missing skills!</span>
                    )}
                  </div>
                </div>
              </div>

              {/* AI Explanation */}
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" />
                  AI Explanation
                </h4>
                <p className="text-muted-foreground">{selectedCandidate.explanation}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
