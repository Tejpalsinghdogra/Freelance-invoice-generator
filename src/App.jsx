import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddClient from './pages/AddClient';
import CreateInvoice from './pages/CreateInvoice';
import AllInvoices from './pages/AllInvoices';
import InvoicePreview from './pages/InvoicePreview';

function App() {
  const [clients, setClients] = useState(() => {
    const savedClients = localStorage.getItem('invoiceClients');
    return savedClients ? JSON.parse(savedClients) : [];
  });

  const [invoices, setInvoices] = useState(() => {
    const savedInvoices = localStorage.getItem('invoiceInvoices');
    return savedInvoices ? JSON.parse(savedInvoices) : [];
  });

  // Save clients to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('invoiceClients', JSON.stringify(clients));
  }, [clients]);

  // Save invoices to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('invoiceInvoices', JSON.stringify(invoices));
  }, [invoices]);

  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={<Dashboard clients={clients} invoices={invoices} />} 
            />
            <Route 
              path="/clients/add" 
              element={<AddClient clients={clients} setClients={setClients} />} 
            />
            <Route 
              path="/invoices/create" 
              element={<CreateInvoice clients={clients} invoices={invoices} setInvoices={setInvoices} />} 
            />
            <Route 
              path="/invoices" 
              element={<AllInvoices clients={clients} invoices={invoices} />} 
            />
            <Route 
              path="/invoices/:id" 
              element={<InvoicePreview clients={clients} invoices={invoices} setInvoices={setInvoices} />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
