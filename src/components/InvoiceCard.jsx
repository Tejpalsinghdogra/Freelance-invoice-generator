import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import './InvoiceCard.css';

export default function InvoiceCard({ invoice, client }) {
  const navigate = useNavigate();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <tr className="invoice-table-row" onClick={() => navigate(`/invoices/${invoice.id}`)}>
      <td className="row-invoice-no">{invoice.invoiceNumber}</td>
      <td className="row-client">{client ? client.name : 'Unknown Client'}</td>
      <td className="row-date">{invoice.issueDate}</td>
      <td className="row-date">{invoice.dueDate}</td>
      <td className="amount-cell">{formatCurrency(invoice.total)}</td>
      <td className="row-badge"><StatusBadge status={invoice.status} /></td>
    </tr>
  );
}
