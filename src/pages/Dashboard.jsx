import { Link } from 'react-router-dom';
import InvoiceCard from '../components/InvoiceCard';
import './Dashboard.css';

export default function Dashboard({ clients, invoices }) {
  const totalInvoices = invoices.length;
  const totalEarned = invoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.total, 0);
  const unpaidAmount = invoices
    .filter(inv => inv.status === 'unpaid')
    .reduce((sum, inv) => sum + inv.total, 0);

  const recentInvoices = [...invoices]
    .sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate))
    .slice(0, 5);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getClient = (clientId) => clients.find(c => c.id === clientId);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <Link to="/invoices/create" className="create-btn">
          Add Invoice
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">TOTAL INVOICES</span>
            <span className="stat-value">{totalInvoices}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">TOTAL EARNED</span>
            <span className="stat-value">{formatCurrency(totalEarned)}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">UNPAID AMOUNT</span>
            <span className="stat-value">{formatCurrency(unpaidAmount)}</span>
          </div>
        </div>
      </div>

      <div className="recent-section">
        <h2>Recent Invoices</h2>
        {recentInvoices.length === 0 ? (
          <div className="empty-state">
            <p>No invoices yet. Create your first one!</p>
            <Link to="/invoices/create" className="empty-cta">Create Invoice</Link>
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
                {recentInvoices.map(invoice => (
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
    </div>
  );
}
