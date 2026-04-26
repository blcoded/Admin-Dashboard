export const AIRTABLE_TOKEN = import.meta.env.VITE_AIRTABLE_TOKEN;
export const AIRTABLE_BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID;

const baseUrl = `/api/airtable/${AIRTABLE_BASE_ID}`;

const headers = {
  Authorization: `Bearer ${AIRTABLE_TOKEN}`,
  "Content-Type": "application/json",
};

async function fetchTable(tableName) {
  const response = await fetch(`${baseUrl}/${encodeURIComponent(tableName)}`, {
    headers,
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${tableName}: ${response.statusText}`);
  }
  const data = await response.json();
  return data.records;
}

export const fetchClients = () => fetchTable("Clients");
export const fetchProjects = () => fetchTable("Projects");
export const fetchTasks = () => fetchTable("Tasks");
export const fetchCommunications = () => fetchTable("Communications");
export const fetchInvoices = () => fetchTable("Invoices");
