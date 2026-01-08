import { useState } from 'react';
import { Upload, FileText, Check, Briefcase, GraduationCap, Code, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SkillBadge } from '@/components/shared/SkillBadge';
import { jobRoles, candidateSkills } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function ResumeUpload() {
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'success'>('idle');
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [dragActive, setDragActive] = useState(false);

  const handleUpload = () => {
    setUploadState('uploading');
    setTimeout(() => setUploadState('success'), 1500);
  };

  const extractedData = {
    education: [
      { degree: 'B.Tech Computer Science', institution: 'IIT Delhi', year: '2021-2025', gpa: '8.5' },
    ],
    experience: [
      { role: 'ML Intern', company: 'Tech Startup', duration: '3 months', description: 'Developed NLP models for text classification' },
    ],
    projects: [
      { name: 'Sentiment Analysis Tool', tech: 'Python, BERT, Flask', description: 'Built a real-time sentiment analyzer' },
      { name: 'E-commerce Recommendation', tech: 'Collaborative Filtering', description: 'Product recommendation system' },
    ],
  };

  const selectedRoleData = jobRoles.find(r => r.id === selectedRole);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Resume & Role Selection</h1>
        <p className="text-muted-foreground mt-1">Upload your resume and select the role you're applying for</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Resume Upload
            </CardTitle>
            <CardDescription>Upload your resume in PDF or DOCX format</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className={cn(
                "border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer",
                dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
                uploadState === 'success' && "border-success bg-success/5"
              )}
              onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => { e.preventDefault(); setDragActive(false); handleUpload(); }}
              onClick={() => uploadState === 'idle' && handleUpload()}
            >
              {uploadState === 'idle' && (
                <>
                  <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-lg font-medium text-foreground">Drag & drop your resume</p>
                  <p className="text-sm text-muted-foreground mt-1">or click to browse</p>
                  <p className="text-xs text-muted-foreground mt-3">Supports PDF, DOCX (Max 5MB)</p>
                </>
              )}
              {uploadState === 'uploading' && (
                <>
                  <div className="w-12 h-12 mx-auto border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                  <p className="text-lg font-medium text-foreground">Parsing resume...</p>
                  <p className="text-sm text-muted-foreground mt-1">Extracting skills and experience</p>
                </>
              )}
              {uploadState === 'success' && (
                <>
                  <div className="w-12 h-12 mx-auto bg-success rounded-full flex items-center justify-center mb-4">
                    <Check className="w-6 h-6 text-success-foreground" />
                  </div>
                  <p className="text-lg font-medium text-foreground">Resume uploaded successfully!</p>
                  <p className="text-sm text-muted-foreground mt-1">resume_john_doe.pdf</p>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Role Selection */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Job Role Selection
            </CardTitle>
            <CardDescription>Select the role you're applying for</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {jobRoles.map((role) => (
                  <SelectItem key={role.id} value={role.id}>
                    {role.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedRoleData && (
              <div className="p-4 rounded-lg bg-secondary/50 animate-scale-in">
                <h4 className="font-semibold text-foreground">{selectedRoleData.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{selectedRoleData.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {selectedRoleData.skills.slice(0, 5).map((skill) => (
                    <SkillBadge key={skill} skill={skill} size="sm" />
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Extracted Information */}
      {uploadState === 'success' && (
        <div className="grid lg:grid-cols-2 gap-6 animate-slide-up">
          {/* Skills */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="w-5 h-5 text-primary" />
                Extracted Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {candidateSkills.map((skill) => (
                  <SkillBadge 
                    key={skill.name} 
                    skill={skill.name} 
                    level={skill.level}
                    variant={skill.level >= 75 ? 'success' : skill.level >= 50 ? 'warning' : 'default'}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-primary" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent>
              {extractedData.education.map((edu, index) => (
                <div key={index} className="p-3 rounded-lg bg-secondary/50">
                  <p className="font-semibold text-foreground">{edu.degree}</p>
                  <p className="text-sm text-muted-foreground">{edu.institution} • {edu.year}</p>
                  <p className="text-sm text-primary mt-1">GPA: {edu.gpa}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Experience */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                Experience
              </CardTitle>
            </CardHeader>
            <CardContent>
              {extractedData.experience.map((exp, index) => (
                <div key={index} className="p-3 rounded-lg bg-secondary/50">
                  <p className="font-semibold text-foreground">{exp.role}</p>
                  <p className="text-sm text-muted-foreground">{exp.company} • {exp.duration}</p>
                  <p className="text-sm text-foreground/80 mt-1">{exp.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Projects */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FolderOpen className="w-5 h-5 text-primary" />
                Projects
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {extractedData.projects.map((project, index) => (
                <div key={index} className="p-3 rounded-lg bg-secondary/50">
                  <p className="font-semibold text-foreground">{project.name}</p>
                  <p className="text-xs text-primary">{project.tech}</p>
                  <p className="text-sm text-foreground/80 mt-1">{project.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Continue Button */}
      {uploadState === 'success' && selectedRole && (
        <div className="flex justify-end animate-fade-in">
          <Button size="lg" className="gradient-primary text-primary-foreground shadow-glow">
            Continue to AI Screening
          </Button>
        </div>
      )}
    </div>
  );
}
