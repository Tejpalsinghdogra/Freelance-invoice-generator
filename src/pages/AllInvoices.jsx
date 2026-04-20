import { useState } from 'react';
import InvoiceCard from '../components/InvoiceCard';
import './AllInvoices.css';

export default function AllInvoices({ clients, invoices }) {
  const [filter, setFilter] = useState('all');

  const getClient = (clientId) => clients.find(c => c.id === clientId);

  const filteredInvoices = filter === 'all' 
    ? invoices 
    : invoices.filter(inv => inv.status === filter);

  const sortedInvoices = [...filteredInvoices].sort(
    (a, b) => new Date(b.issueDate) - new Date(a.issueDate)
  );

  return (
    <div className="all-invoices-page">
      <div className="page-header">
        <h1>All Invoices</h1>
        <p>{invoices.length} total invoices</p>
      </div>

      <div className="filter-tabs">
        <button 
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={`filter-tab ${filter === 'paid' ? 'active' : ''}`}
          onClick={() => setFilter('paid')}
        >
          Paid
        </button>
        <button 
          className={`filter-tab ${filter === 'unpaid' ? 'active' : ''}`}
          onClick={() => setFilter('unpaid')}
        >
          Unpaid
        </button>
        <button 
          className={`filter-tab ${filter === 'draft' ? 'active' : ''}`}
          onClick={() => setFilter('draft')}
        >
          Draft
        </button>
      </div>

      {sortedInvoices.length === 0 ? (
        <div className="empty-state">
          <p>No {filter !== 'all' ? filter : ''} invoices found</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="invoices-table">
            <thead>
              <tr>
                <th>Invoice No.</th>
                <th>Client</th>
                <th>Date</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedInvoices.map(invoice => (
                <InvoiceCard
                  key={invoice.id}
                  invoice={invoice}
                  client={getClient(invoice.clientId)}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
