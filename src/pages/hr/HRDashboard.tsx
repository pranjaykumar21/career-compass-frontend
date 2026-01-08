import { Users, UserCheck, UserX, Clock, TrendingUp, FileText } from 'lucide-react';
import { StatCard } from '@/components/shared/StatCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { candidates, analyticsData } from '@/data/mockData';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { ProgressRing } from '@/components/shared/ProgressRing';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function HRDashboard() {
  const fitCount = candidates.filter(c => c.status === 'fit').length;
  const reviewCount = candidates.filter(c => c.status === 'review').length;
  const unfitCount = candidates.filter(c => c.status === 'unfit').length;
  const avgScore = Math.round(candidates.reduce((acc, c) => acc + c.finalFit, 0) / candidates.length);

  const recentCandidates = candidates.slice(0, 3);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">HR Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of candidate screening and analytics</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Last updated</p>
          <p className="text-sm font-medium text-foreground">Today, 2:30 PM</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Candidates"
          value={candidates.length}
          icon={<Users className="w-5 h-5" />}
          trend={{ value: 12, positive: true }}
        />
        <StatCard
          title="Fit Candidates"
          value={fitCount}
          icon={<UserCheck className="w-5 h-5" />}
          description={`${Math.round((fitCount / candidates.length) * 100)}% of total`}
        />
        <StatCard
          title="Pending Review"
          value={reviewCount}
          icon={<Clock className="w-5 h-5" />}
          description="Needs attention"
        />
        <StatCard
          title="Average Score"
          value={`${avgScore}%`}
          icon={<TrendingUp className="w-5 h-5" />}
          trend={{ value: 5, positive: true }}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly Applications Chart */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Weekly Applications</CardTitle>
            <CardDescription>Application trend over the last 4 weeks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsData.weeklyApplications}>
                  <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar 
                    dataKey="applications" 
                    fill="hsl(var(--primary))" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Fit Distribution Chart */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Candidate Distribution</CardTitle>
            <CardDescription>Fit vs Review vs Unfit breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center gap-8">
              <div className="w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analyticsData.fitDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {analyticsData.fitDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {analyticsData.fitDistribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-foreground font-medium">{item.name}</span>
                    <span className="text-sm text-muted-foreground">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Candidates */}
      <Card className="shadow-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Candidates</CardTitle>
              <CardDescription>Latest candidate submissions</CardDescription>
            </div>
            <a href="/hr/candidates" className="text-sm text-primary hover:underline">
              View all →
            </a>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentCandidates.map((candidate) => (
              <div 
                key={candidate.id}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                    {candidate.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{candidate.name}</p>
                    <p className="text-sm text-muted-foreground">{candidate.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm text-muted-foreground">Resume Match</p>
                    <p className="font-semibold text-foreground">{candidate.resumeMatch}%</p>
                  </div>
                  <ProgressRing progress={candidate.finalFit} size={50} strokeWidth={4} />
                  <StatusBadge status={candidate.status} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Role-wise Scores */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Role-wise Average Scores</CardTitle>
          <CardDescription>Average fit score by job role</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.roleWiseScores} layout="vertical">
                <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis type="category" dataKey="role" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} width={100} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Bar 
                  dataKey="avgScore" 
                  fill="hsl(var(--accent))" 
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
