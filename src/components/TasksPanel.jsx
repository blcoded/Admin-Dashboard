import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';

export function TasksPanel({ tasks, clients, isLoading }) {
  const [filter, setFilter] = useState('Active'); // Active means To Do, In Progress, Waiting

  if (isLoading) {
    return (
      <Card className="col-span-full xl:col-span-1">
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="animate-pulse bg-border/50 h-12 w-full rounded-md"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const priorityWeights = { High: 1, Medium: 2, Low: 3 };
  const priorityBadgeVariant = { High: 'red', Medium: 'amber', Low: 'green' };

  const filteredTasks = tasks
    ?.filter(t => {
      const status = t.fields?.Status;
      if (filter === 'Active') {
        return ['To Do', 'In Progress', 'Waiting'].includes(status);
      } else if (filter === 'All') {
        return true;
      }
      return status === filter;
    })
    .map(t => {
      const clientId = t.fields?.Client?.[0];
      const client = clients?.find(c => c.id === clientId);
      const priority = t.fields?.Priority || 'Low';
      return {
        id: t.id,
        title: t.fields?.['Task Title'] || 'Untitled',
        clientName: client?.fields?.Name || 'Unknown Client',
        status: t.fields?.Status,
        priority: priority,
        priorityWeight: priorityWeights[priority] || 4,
        dueDateStr: t.fields?.['Due Date']
      };
    })
    .sort((a, b) => {
      if (a.priorityWeight !== b.priorityWeight) {
        return a.priorityWeight - b.priorityWeight;
      }
      if (!a.dueDateStr) return 1;
      if (!b.dueDateStr) return -1;
      return a.dueDateStr.localeCompare(b.dueDateStr);
    }) || [];

  return (
    <Card className="col-span-full xl:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle>Tasks</CardTitle>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-background border border-border text-sm rounded px-2 py-1 outline-none focus:border-accent text-muted"
        >
          <option value="Active">Active (To Do/In Progress/Waiting)</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Waiting">Waiting</option>
          <option value="Done">Done</option>
          <option value="Overdue">Overdue</option>
          <option value="All">All Tasks</option>
        </select>
      </CardHeader>
      <CardContent className="overflow-x-auto max-h-[400px] overflow-y-auto">
        {filteredTasks.length === 0 ? (
          <div className="p-4 text-center text-muted text-sm border border-dashed border-border rounded-md">
            No tasks found for this filter.
          </div>
        ) : (
          <div className="space-y-1">
            {filteredTasks.map(task => (
              <div key={task.id} className="flex items-center justify-between p-2 hover:bg-border/30 rounded-md transition-colors border border-transparent hover:border-border/50">
                <div className="flex flex-col min-w-0 pr-4">
                  <span className="font-medium text-sm truncate">{task.title}</span>
                  <span className="text-xs text-muted truncate">{task.clientName}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="data-value text-muted w-24 text-right">
                    {task.dueDateStr || '-'}
                  </span>
                  <div className="w-20 text-center">
                    <Badge variant={priorityBadgeVariant[task.priority] || 'default'}>
                      {task.priority}
                    </Badge>
                  </div>
                  <div className="w-24 text-center hidden sm:block">
                     <span className="text-xs text-muted">{task.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
