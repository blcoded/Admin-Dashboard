import React, { useState, useEffect } from 'react';
import { useDashboardData } from '../hooks/useDashboardData';
import { TopStatsBar } from './TopStatsBar';
import { ActiveProjectsPanel } from './ActiveProjectsPanel';
import { TasksPanel } from './TasksPanel';
import { ActionableEmailsPanel } from './ActionableEmailsPanel';
import { RecentCommunicationsLog } from './RecentCommunicationsLog';
import { InvoiceTracker } from './InvoiceTracker';
import { RefreshCw } from 'lucide-react';
import { differenceInSeconds } from 'date-fns';

export function Dashboard() {
  const {
    clients,
    projects,
    tasks,
    communications,
    invoices,
    isLoading,
    isError,
    lastUpdated,
    refetch
  } = useDashboardData();

  const [secondsAgo, setSecondsAgo] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsAgo(differenceInSeconds(new Date(), lastUpdated));
    }, 1000);
    return () => clearInterval(interval);
  }, [lastUpdated]);

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-text">Consulting Admin</h1>
            <p className="text-sm text-muted">Operations Overview</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-muted font-mono">
              <span className={`w-2 h-2 rounded-full ${isLoading ? 'bg-status-amber animate-pulse' : isError ? 'bg-status-red' : 'bg-status-green'}`}></span>
              {isLoading ? 'Updating...' : `Last updated: ${secondsAgo}s ago`}
            </div>
            <button 
              onClick={refetch}
              disabled={isLoading}
              className="p-2 hover:bg-panel rounded-md transition-colors border border-transparent hover:border-border text-muted hover:text-text disabled:opacity-50"
              title="Force refresh"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </header>

        {isError && (
          <div className="bg-status-red/10 border border-status-red/30 text-status-red p-4 rounded-md text-sm">
            There was an error fetching data from Airtable. Please check your API credentials and base configuration.
          </div>
        )}

        {/* Top Stats */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both" style={{ animationDelay: '0ms' }}>
          <TopStatsBar 
            clients={clients} 
            projects={projects} 
            tasks={tasks} 
            communications={communications} 
            isLoading={isLoading} 
          />
        </div>

        {/* Main Grid Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          
          {/* Left Column (Projects & Tasks) */}
          <div className="xl:col-span-2 space-y-6">
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both" style={{ animationDelay: '100ms' }}>
              <ActiveProjectsPanel projects={projects} clients={clients} isLoading={isLoading} />
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both" style={{ animationDelay: '200ms' }}>
              <TasksPanel tasks={tasks} clients={clients} isLoading={isLoading} />
            </div>
          </div>

          {/* Right Column (Comms) */}
          <div className="space-y-6">
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both" style={{ animationDelay: '300ms' }}>
              <ActionableEmailsPanel communications={communications} clients={clients} isLoading={isLoading} />
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both" style={{ animationDelay: '400ms' }}>
              <RecentCommunicationsLog communications={communications} clients={clients} isLoading={isLoading} />
            </div>
          </div>
        </div>

        {/* Bottom Section (Invoices) */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both" style={{ animationDelay: '500ms' }}>
          <InvoiceTracker invoices={invoices} clients={clients} isLoading={isLoading} />
        </div>

      </div>
    </div>
  );
}
