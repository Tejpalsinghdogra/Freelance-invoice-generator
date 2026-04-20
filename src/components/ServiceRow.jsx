import './ServiceRow.css';

export default function ServiceRow({ service, index, onChange, onDelete, canDelete }) {
  const handleChange = (field, value) => {
    onChange(index, field, value);
  };

  const subtotal = service.quantity * service.unitPrice;

  return (
    <div className="service-row">
      <div className="col-desc row-input">
        <input
          type="text"
          placeholder="Service description"
          value={service.description}
          onChange={(e) => handleChange('description', e.target.value)}
        />
      </div>
      <div className="col-qty row-input">
        <input
          type="number"
          placeholder="Qty"
          value={service.quantity || ''}
          onChange={(e) => handleChange('quantity', parseFloat(e.target.value) || 0)}
          min="0"
        />
      </div>
      <div className="col-price row-input">
        <input
          type="number"
          placeholder="Price"
          value={service.unitPrice || ''}
          onChange={(e) => handleChange('unitPrice', parseFloat(e.target.value) || 0)}
          min="0"
          step="0.01"
        />
      </div>
      <div className="col-total row-text-val">
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="col-action action-btn-container">
        {canDelete && (
          <button type="button" className="delete-service-btn" onClick={() => onDelete(index)}>
            Remove
          </button>
        )}
      </div>
    </div>
  );
}
