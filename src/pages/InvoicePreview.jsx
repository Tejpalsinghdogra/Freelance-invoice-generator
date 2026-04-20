import { useParams, useNavigate } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import './InvoicePreview.css';

export default function InvoicePreview({ clients, invoices, setInvoices }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const invoice = invoices.find(inv => inv.id === parseInt(id));
  const client = invoice ? clients.find(c => c.id === invoice.clientId) : null;

  if (!invoice) {
    return (
      <div className="preview-not-found">
        <h2>Invoice not found</h2>
        <button onClick={() => navigate('/invoices')}>Back to Invoices</button>
      </div>
    );
  }

  const handleMarkAsPaid = () => {
    setInvoices(prev => prev.map(inv => 
      inv.id === invoice.id ? { ...inv, status: 'paid' } : inv
    ));
  };

  const handlePrint = () => {
    window.print();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="preview-page">
      <div className="preview-actions-container">
        <button className="back-btn" onClick={() => navigate('/invoices')}>
          Back to Invoices
        </button>
        <div className="action-buttons">
          <button className="print-btn outlined-btn" onClick={handlePrint}>
            Print Invoice
          </button>
          {invoice.status !== 'paid' && (
            <button className="mark-paid-btn filled-btn" onClick={handleMarkAsPaid}>
              Mark as Paid
            </button>
          )}
        </div>
      </div>

      <div className="invoice-document" id="invoice-print-area">
        <div className="invoice-header-section">
          <div className="invoice-brand">
            <h1 className="company-logo-text">Company Name Ltd.</h1>
          </div>
          <div className="invoice-title">
            <h2>INVOICE</h2>
            <div className="invoice-number-display">{invoice.invoiceNumber}</div>
            <StatusBadge status={invoice.status} />
          </div>
        </div>

        <div className="invoice-parties">
          <div className="to-section client-info-block">
            <span className="party-label">Billed To</span>
            <p className="client-name-bold">{client ? client.name : 'Unknown'}</p>
            {client?.company && <p>{client.company}</p>}
            {client?.email && <p>{client.email}</p>}
            {client?.phone && <p>{client.phone}</p>}
            {client?.address && <p>{client.address}</p>}
          </div>
          <div className="invoice-dates-card">
            <div className="date-item">
              <span className="date-label">Date Issued</span>
              <span className="date-value">{invoice.issueDate}</span>
            </div>
            <div className="date-item">
              <span className="date-label">Due Date</span>
              <span className="date-value">{invoice.dueDate}</span>
            </div>
          </div>
        </div>

        <table className="preview-services-table">
          <thead>
            <tr>
              <th>Description</th>
              <th className="qty-col">Qty</th>
              <th>Unit Price</th>
              <th className="total-col">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.services.map((service, index) => (
              <tr key={index}>
                <td className="desc-cell">{service.description || 'Service'}</td>
                <td className="qty-col">{service.quantity}</td>
                <td>{formatCurrency(service.unitPrice)}</td>
                <td className="total-col">{formatCurrency(service.quantity * service.unitPrice)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="invoice-totals-wrapper">
          <div className="invoice-totals">
            <div className="total-line">
              <span>Subtotal</span>
              <span>{formatCurrency(invoice.total)}</span>
            </div>
            <div className="total-line grand-total">
              <span>Total Due</span>
              <span>{formatCurrency(invoice.total)}</span>
            </div>
          </div>
        </div>

        <div className="invoice-footer">
          <p className="payment-terms">Thank you for your business. Payment is due within 30 days of the invoice date.</p>
        </div>
      </div>
    </div>
  );
}
