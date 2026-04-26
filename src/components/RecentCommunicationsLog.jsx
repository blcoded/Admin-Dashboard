import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

export function RecentCommunicationsLog({ communications, clients, isLoading }) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Inbound Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="animate-pulse bg-border/50 h-10 w-full rounded-md"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const recentInbound = communications
    ?.filter(c => c.fields?.Direction === 'Inbound')
    .sort((a, b) => {
      const dateA = a.fields?.['Date Received'];
      const dateB = b.fields?.['Date Received'];
      if (!dateA) return 1;
      if (!dateB) return -1;
      return new Date(dateB).getTime() - new Date(dateA).getTime();
    })
    .slice(0, 10)
    .map(c => {
      const clientId = c.fields?.Client?.[0];
      const client = clients?.find(cl => cl.id === clientId);
      return {
        id: c.id,
        subject: c.fields?.Subject || 'No Subject',
        clientName: client?.fields?.Name || 'Unknown Client',
        classification: c.fields?.Classification || 'Unknown',
        dateReceived: c.fields?.['Date Received'],
        direction: c.fields?.Direction
      };
    }) || [];

  const classificationVariant = {
    Client: 'blue',
    Admin: 'grey',
    Junk: 'grey'
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Inbound Log</CardTitle>
      </CardHeader>
      <CardContent>
        {recentInbound.length === 0 ? (
          <div className="p-4 text-center text-muted text-sm border border-dashed border-border rounded-md">
            No recent inbound communications.
          </div>
        ) : (
          <div className="space-y-2">
            {recentInbound.map(comm => (
              <div key={comm.id} className="flex items-center gap-3 p-2 hover:bg-border/30 rounded-md transition-colors border border-transparent hover:border-border/50">
                <div className="text-accent shrink-0">
                   <ArrowDownLeft className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <span className="font-medium text-sm truncate pr-2">{comm.subject}</span>
                    <span className="data-value text-muted text-xs shrink-0">
                      {comm.dateReceived ? new Date(comm.dateReceived).toLocaleDateString() : '-'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted truncate">{comm.clientName}</span>
                    <Badge variant={classificationVariant[comm.classification] || 'default'}>
                      {comm.classification}
                    </Badge>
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
