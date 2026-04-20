import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ServiceRow from '../components/ServiceRow';
import './CreateInvoice.css';

export default function CreateInvoice({ clients, invoices, setInvoices }) {
  const navigate = useNavigate();

  const getNextInvoiceNumber = () => {
    const maxNum = invoices.reduce((max, inv) => {
      const num = parseInt(inv.invoiceNumber.replace('INV-', ''));
      return num > max ? num : max;
    }, 0);
    return `INV-${String(maxNum + 1).padStart(3, '0')}`;
  };

  const [formData, setFormData] = useState({
    clientId: clients.length > 0 ? clients[0].id : '',
    invoiceNumber: getNextInvoiceNumber(),
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    status: 'draft'
  });

  const [services, setServices] = useState([
    { id: Date.now(), description: '', quantity: 1, unitPrice: 0 }
  ]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleServiceChange = (index, field, value) => {
    const updated = [...services];
    updated[index] = { ...updated[index], [field]: value };
    setServices(updated);
  };

  const addService = () => {
    setServices([...services, { id: Date.now(), description: '', quantity: 1, unitPrice: 0 }]);
  };

  const deleteService = (index) => {
    if (services.length > 1) {
      setServices(services.filter((_, i) => i !== index));
    }
  };

  const calculateTotal = () => {
    return services.reduce((sum, s) => sum + (s.quantity * s.unitPrice), 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newInvoice = {
      id: Date.now(),
      ...formData,
      services,
      total: calculateTotal()
    };

    setInvoices(prev => [...prev, newInvoice]);
    navigate('/invoices');
  };

  return (
    <div className="create-invoice-page">
      <div className="page-header">
        <h1>Create Invoice</h1>
        <p>Fill in the details to create a new invoice</p>
      </div>

      <div className="invoice-form-container">
        <form onSubmit={handleSubmit} className="invoice-form">
          <div className="form-section">
            <h3>Client & Invoice Details</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>Select Client *</label>
                <select
                  value={formData.clientId}
                  onChange={(e) => handleChange('clientId', e.target.value)}
                  required
                >
                  {clients.length === 0 && <option value="">No clients - add one first</option>}
                  {clients.map(client => (
                    <option key={client.id} value={client.id}>
                      {client.name} {client.company ? `(${client.company})` : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Invoice Number</label>
                <input
                  type="text"
                  value={formData.invoiceNumber}
                  onChange={(e) => handleChange('invoiceNumber', e.target.value)}
                  readOnly
                  className="readonly-input"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Issue Date *</label>
                <input
                  type="date"
                  value={formData.issueDate}
                  onChange={(e) => handleChange('issueDate', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Due Date *</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => handleChange('dueDate', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  <option value="draft">Draft</option>
                  <option value="unpaid">Unpaid</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section services-section">
            <div className="section-header">
              <h3>Services</h3>
            </div>

            <div className="services-table-header">
              <div className="col-desc">Description</div>
              <div className="col-qty">Qty</div>
              <div className="col-price">Unit Price</div>
              <div className="col-total">Total</div>
              <div className="col-action"></div>
            </div>

            <div className="services-list">
              {services.map((service, index) => (
                <ServiceRow
                  key={service.id}
                  service={service}
                  index={index}
                  onChange={handleServiceChange}
                  onDelete={deleteService}
                  canDelete={services.length > 1}
                />
              ))}
            </div>

            <button type="button" className="add-service-btn" onClick={addService}>
              Add Service
            </button>
          </div>

          <div className="total-section">
            <div className="total-row">
              <span>Total Amount</span>
              <span className="total-value">${calculateTotal().toFixed(2)}</span>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={() => navigate('/')}>
              Cancel
            </button>
            <button type="submit" className="submit-btn" disabled={clients.length === 0}>
              Create Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
