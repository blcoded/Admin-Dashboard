import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { differenceInDays, startOfDay, parseISO } from 'date-fns';

export function ActiveProjectsPanel({ projects, clients, isLoading }) {
  if (isLoading) {
    return (
      <Card className="col-span-full lg:col-span-2">
        <CardHeader>
          <CardTitle>Active Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="animate-pulse bg-border/50 h-10 w-full rounded-md"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const activeProjects = projects
    ?.filter(p => p.fields?.Status === 'Active')
    .map(p => {
      const clientId = p.fields?.Client?.[0];
      const client = clients?.find(c => c.id === clientId);
      const dueDateStr = p.fields?.['Due Date'];
      const dueDate = dueDateStr ? parseISO(dueDateStr) : null;
      
      let daysUntilDue = null;
      let rowHighlight = '';
      
      if (dueDate) {
        daysUntilDue = differenceInDays(startOfDay(dueDate), startOfDay(new Date()));
        if (daysUntilDue < 0) {
          rowHighlight = 'bg-status-red/10 border-l-2 border-status-red';
        } else if (daysUntilDue <= 7) {
          rowHighlight = 'bg-status-amber/10 border-l-2 border-status-amber';
        } else {
          rowHighlight = 'border-l-2 border-transparent';
        }
      } else {
        rowHighlight = 'border-l-2 border-transparent';
      }

      return {
        id: p.id,
        name: p.fields?.['Project Name'] || 'Unknown',
        clientName: client?.fields?.Name || 'Unknown Client',
        status: p.fields?.Status,
        dueDateStr,
        dueDate,
        daysUntilDue,
        rowHighlight
      };
    })
    .sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.getTime() - b.dueDate.getTime();
    }) || [];

  return (
    <Card className="col-span-full xl:col-span-2">
      <CardHeader>
        <CardTitle>Active Projects</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        {activeProjects.length === 0 ? (
          <div className="p-4 text-center text-muted text-sm border border-dashed border-border rounded-md">
            No active projects found.
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-2 font-medium text-muted text-sm px-2">Project Name</th>
                <th className="pb-2 font-medium text-muted text-sm px-2">Client</th>
                <th className="pb-2 font-medium text-muted text-sm px-2">Status</th>
                <th className="pb-2 font-medium text-muted text-sm px-2">Due Date</th>
                <th className="pb-2 font-medium text-muted text-sm px-2 text-right">Days Left</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-border/50">
              {activeProjects.map(project => (
                <tr key={project.id} className={`hover:bg-border/30 transition-colors ${project.rowHighlight}`}>
                  <td className="py-2.5 px-2 font-medium">{project.name}</td>
                  <td className="py-2.5 px-2 text-muted">{project.clientName}</td>
                  <td className="py-2.5 px-2">
                    <Badge variant="blue">{project.status}</Badge>
                  </td>
                  <td className="py-2.5 px-2 data-value text-muted">
                    {project.dueDateStr || '-'}
                  </td>
                  <td className="py-2.5 px-2 data-value text-right font-medium">
                    {project.daysUntilDue !== null ? (
                      <span className={project.daysUntilDue < 0 ? 'text-status-red' : project.daysUntilDue <= 7 ? 'text-status-amber' : ''}>
                        {project.daysUntilDue < 0 ? `Past due (${Math.abs(project.daysUntilDue)})` : project.daysUntilDue}
                      </span>
                    ) : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </CardContent>
    </Card>
  );
}
