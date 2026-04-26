import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Users, Briefcase, AlertCircle, MailWarning } from 'lucide-react';
import { isBefore, startOfDay } from 'date-fns';

export function TopStatsBar({ clients, projects, tasks, communications, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {[1, 2, 3, 4].map(i => (
          <Card key={i} className="h-24 justify-center">
            <div className="animate-pulse bg-border/50 h-10 w-1/2 rounded-md mb-2"></div>
            <div className="animate-pulse bg-border/50 h-6 w-1/3 rounded-md"></div>
          </Card>
        ))}
      </div>
    );
  }

  // Calculate stats
  const activeClients = clients?.filter(c => c.fields?.Status === 'Active').length || 0;
  
  const activeProjects = projects?.filter(p => p.fields?.Status === 'Active').length || 0;
  
  const today = startOfDay(new Date());
  const overdueTasks = tasks?.filter(t => {
    const isOverdueStatus = t.fields?.Status === 'Overdue';
    const dueDate = t.fields?.['Due Date'] ? new Date(t.fields['Due Date']) : null;
    const isPastDue = dueDate && isBefore(startOfDay(dueDate), today) && t.fields?.Status !== 'Done';
    return isOverdueStatus || isPastDue;
  }).length || 0;

  const pendingEmails = communications?.filter(c => 
    c.fields?.['Reply Status'] === 'Pending Approval'
  ).length || 0;

  const stats = [
    {
      title: "Active Clients",
      value: activeClients,
      icon: <Users className="h-4 w-4 text-accent" />,
    },
    {
      title: "Active Projects",
      value: activeProjects,
      icon: <Briefcase className="h-4 w-4 text-accent" />,
    },
    {
      title: "Overdue Tasks",
      value: overdueTasks,
      icon: <AlertCircle className="h-4 w-4 text-status-red" />,
      valueClass: overdueTasks > 0 ? "text-status-red" : "",
    },
    {
      title: "Pending Approvals",
      value: pendingEmails,
      icon: <MailWarning className="h-4 w-4 text-status-amber" />,
      valueClass: pendingEmails > 0 ? "text-status-amber" : "",
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted">
              {stat.title}
            </CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold font-mono ${stat.valueClass || 'text-text'}`}>
              {stat.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
