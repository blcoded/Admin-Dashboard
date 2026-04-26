import { useState, useEffect } from 'react';
import {
  fetchClients,
  fetchProjects,
  fetchTasks,
  fetchCommunications,
  fetchInvoices,
} from '../api/airtable';

export function useDashboardData() {
  const [data, setData] = useState({
    clients: [],
    projects: [],
    tasks: [],
    communications: [],
    invoices: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const fetchData = async () => {
    setIsError(false);
    try {
      const [
        clientsData,
        projectsData,
        tasksData,
        communicationsData,
        invoicesData,
      ] = await Promise.all([
        fetchClients(),
        fetchProjects(),
        fetchTasks(),
        fetchCommunications(),
        fetchInvoices(),
      ]);

      setData({
        clients: clientsData,
        projects: projectsData,
        tasks: tasksData,
        communications: communicationsData,
        invoices: invoicesData,
      });
      setLastUpdated(new Date());
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData(); // Initial fetch

    const interval = setInterval(() => {
      fetchData(); // Polling every 60s
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return { ...data, isLoading, isError, lastUpdated, refetch: fetchData };
}
