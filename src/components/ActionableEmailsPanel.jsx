import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { AlertCircle } from 'lucide-react';

export function ActionableEmailsPanel({ communications, clients, isLoading }) {
  if (isLoading) {
    return (
      <Card className="border-status-amber/50 bg-status-amber/5">
        <CardHeader>
          <CardTitle className="flex items-center text-status-amber gap-2">
            <AlertCircle className="h-5 w-5" />
            Action Required
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[1, 2].map(i => (
              <div key={i} className="animate-pulse bg-border/50 h-16 w-full rounded-md"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const urgentEmails = communications
    ?.filter(c => c.fields?.['Action Required'] === true && c.fields?.['Reply Status'] === 'Pending Approval')
    .map(c => {
      const clientId = c.fields?.Client?.[0];
      const client = clients?.find(cl => cl.id === clientId);
      return {
        id: c.id,
        subject: c.fields?.Subject || 'No Subject',
        clientName: client?.fields?.Name || 'Unknown Client',
        dateReceived: c.fields?.['Date Received'],
        replyStatus: c.fields?.['Reply Status']
      };
    })
    .sort((a, b) => {
      if (!a.dateReceived) return 1;
      if (!b.dateReceived) return -1;
      return new Date(a.dateReceived).getTime() - new Date(b.dateReceived).getTime();
    }) || [];

  return (
    <Card className="border-status-amber/50 bg-status-amber/5 shadow-status-amber/10 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center text-status-amber gap-2">
          <AlertCircle className="h-5 w-5" />
          Urgent: Pending Approvals
        </CardTitle>
      </CardHeader>
      <CardContent>
        {urgentEmails.length === 0 ? (
          <div className="p-4 text-center text-status-amber/70 text-sm border border-dashed border-status-amber/30 rounded-md">
            No pending approvals required.
          </div>
        ) : (
          <div className="space-y-2">
            {urgentEmails.map(email => (
              <div key={email.id} className="p-3 bg-panel border border-status-amber/30 rounded-md">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-sm line-clamp-1 pr-2" title={email.subject}>{email.subject}</h4>
                  <Badge variant="amber">{email.replyStatus}</Badge>
                </div>
                <div className="flex justify-between items-center text-xs text-muted">
                  <span>{email.clientName}</span>
                  <span className="data-value">{email.dateReceived ? new Date(email.dateReceived).toLocaleDateString() : '-'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
