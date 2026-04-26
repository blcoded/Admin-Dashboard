import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';

export function InvoiceTracker({ invoices, clients, isLoading }) {
  if (isLoading) {
    return (
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Invoice Tracker</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse bg-border/50 h-10 w-full rounded-md"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const statusVariant = {
    Paid: 'green',
    Overdue: 'red',
    Sent: 'blue',
    Draft: 'grey',
    Cancelled: 'grey'
  };

  const formattedInvoices = invoices?.map(inv => {
    const clientId = inv.fields?.Client?.[0];
    const client = clients?.find(c => c.id === clientId);
    return {
      id: inv.id,
      name: inv.fields?.['Invoice Name'] || 'Untitled',
      clientName: client?.fields?.Name || 'Unknown Client',
      amount: inv.fields?.Amount || 0,
      status: inv.fields?.Status || 'Draft',
      dueDateStr: inv.fields?.['Due Date']
    };
  }).sort((a, b) => {
    if (!a.dueDateStr) return 1;
    if (!b.dueDateStr) return -1;
    return new Date(a.dueDateStr).getTime() - new Date(b.dueDateStr).getTime();
  }) || [];

  const totalOutstanding = formattedInvoices
    .filter(inv => ['Sent', 'Overdue'].includes(inv.status))
    .reduce((sum, inv) => sum + inv.amount, 0);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Invoice Tracker</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        {formattedInvoices.length === 0 ? (
          <div className="p-4 text-center text-muted text-sm border border-dashed border-border rounded-md">
            No invoices found.
          </div>
        ) : (
          <>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-2 font-medium text-muted text-sm px-2">Invoice Name</th>
                  <th className="pb-2 font-medium text-muted text-sm px-2">Client</th>
                  <th className="pb-2 font-medium text-muted text-sm px-2 text-right">Amount</th>
                  <th className="pb-2 font-medium text-muted text-sm px-2 text-center">Status</th>
                  <th className="pb-2 font-medium text-muted text-sm px-2 text-right">Due Date</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-border/50">
                {formattedInvoices.map(invoice => (
                  <tr key={invoice.id} className="hover:bg-border/30 transition-colors">
                    <td className="py-2.5 px-2 font-medium">{invoice.name}</td>
                    <td className="py-2.5 px-2 text-muted">{invoice.clientName}</td>
                    <td className="py-2.5 px-2 data-value text-right">{formatCurrency(invoice.amount)}</td>
                    <td className="py-2.5 px-2 text-center">
                      <Badge variant={statusVariant[invoice.status] || 'default'}>{invoice.status}</Badge>
                    </td>
                    <td className="py-2.5 px-2 data-value text-muted text-right">{invoice.dueDateStr || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 pt-3 border-t border-border flex justify-end items-center gap-4">
              <span className="text-sm text-muted font-medium uppercase tracking-wider">Total Outstanding</span>
              <span className="text-lg font-bold data-value text-accent">{formatCurrency(totalOutstanding)}</span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
