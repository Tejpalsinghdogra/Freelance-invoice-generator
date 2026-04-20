# Freelancer Invoice Generator

A professional, full-featured invoice generator built with React. Perfect for freelancers and small businesses to manage clients and create beautiful invoices.

## Features

- 📊 **Dashboard** - Overview with statistics and recent invoices
- 👥 **Client Management** - Add and manage client information
- 📝 **Invoice Creation** - Dynamic service rows with auto-calculation
- 📋 **Invoice Management** - View all invoices with filtering by status
- 👀 **Invoice Preview** - Professional invoice preview with print functionality
- 💾 **Local Storage** - Data persists between sessions
- 🎨 **Professional UI** - Clean, modern design

## Tech Stack

- React 19
- React Router DOM
- Vite (Build tool)
- CSS3 (No external UI libraries)
- localStorage for data persistence

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd invoice-generator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Usage

1. **Add Clients**: Navigate to "Add Client" to add your clients
2. **Create Invoices**: Use "Create Invoice" to generate new invoices
3. **Manage Invoices**: View all invoices and filter by status
4. **Preview & Print**: Click any invoice to preview and print

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation component
│   ├── InvoiceCard.jsx     # Invoice list item
│   ├── ServiceRow.jsx      # Dynamic service row
│   └── StatusBadge.jsx     # Status indicator
├── pages/
│   ├── Dashboard.jsx       # Home page with stats
│   ├── AddClient.jsx       # Client creation form
│   ├── CreateInvoice.jsx   # Invoice creation form
│   ├── AllInvoices.jsx     # Invoice list with filters
│   └── InvoicePreview.jsx  # Invoice preview
├── App.jsx                 # Main app component
└── main.jsx               # App entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Data Storage

All data is stored in the browser's localStorage under the keys:
- `invoiceClients` - Client information
- `invoiceInvoices` - Invoice data

## Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
# Freelance-invoice-generator
