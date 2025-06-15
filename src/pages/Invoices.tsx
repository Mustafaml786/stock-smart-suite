import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Plus, Eye, Download, Mail, Printer, Edit, Trash2, Search } from 'lucide-react';
import { InvoiceForm } from '@/components/invoices/InvoiceForm';
import { InvoicePreview } from '@/components/invoices/InvoicePreview';
import { useToast } from '@/hooks/use-toast';

interface Invoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  customerEmail: string;
  customerAddress?: string;
  date: string;
  dueDate: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  subtotal: number;
  tax: number;
  total: number;
  items: InvoiceItem[];
  notes?: string;
}

interface InvoiceItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  price: number;
  total: number;
}

const Invoices = () => {
  const { toast } = useToast();
  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: '1',
      invoiceNumber: 'INV-001',
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      date: '2024-01-15',
      dueDate: '2024-02-15',
      status: 'sent',
      subtotal: 1000,
      tax: 100,
      total: 1100,
      items: [
        { id: '1', name: 'Product A', description: 'High quality product', quantity: 2, price: 500, total: 1000 }
      ],
      notes: 'Thank you for your business!'
    },
    {
      id: '2',
      invoiceNumber: 'INV-002',
      customerName: 'Jane Smith',
      customerEmail: 'jane@example.com',
      date: '2024-01-20',
      dueDate: '2024-02-20',
      status: 'paid',
      subtotal: 750,
      tax: 75,
      total: 825,
      items: [
        { id: '1', name: 'Product B', description: 'Premium service', quantity: 1, price: 750, total: 750 }
      ]
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const filteredInvoices = invoices.filter(invoice =>
    invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateInvoice = (invoiceData: Omit<Invoice, 'id'>) => {
    const newInvoice: Invoice = {
      ...invoiceData,
      id: Date.now().toString()
    };
    setInvoices([...invoices, newInvoice]);
    setIsCreateDialogOpen(false);
    toast({
      title: "Invoice Created",
      description: `Invoice ${newInvoice.invoiceNumber} has been created successfully.`
    });
  };

  const handleDownloadPDF = (invoice: Invoice) => {
    try {
      // Get the invoice preview element
      const element = document.getElementById('invoice-preview');
      if (!element) {
        toast({
          title: "Error",
          description: "Invoice preview not found. Please open the invoice preview first.",
          variant: "destructive"
        });
        return;
      }

      // Create a new window for printing
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        toast({
          title: "Error", 
          description: "Unable to open print window. Please check your browser settings.",
          variant: "destructive"
        });
        return;
      }

      // Get the invoice HTML content
      const invoiceHTML = element.innerHTML;
      
      // Create a complete HTML document for the PDF
      const fullHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Invoice ${invoice.invoiceNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .invoice-preview { max-width: 800px; margin: 0 auto; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f5f5f5; }
            .text-right { text-align: right; }
            .text-center { text-align: center; }
            .font-bold { font-weight: bold; }
            .text-3xl { font-size: 24px; }
            .text-xl { font-size: 18px; }
            .text-lg { font-size: 16px; }
            .mb-8 { margin-bottom: 32px; }
            .mb-6 { margin-bottom: 24px; }
            .mb-3 { margin-bottom: 12px; }
            .mb-2 { margin-bottom: 8px; }
            .mt-6 { margin-top: 24px; }
            .mt-2 { margin-top: 8px; }
            .py-2 { padding-top: 8px; padding-bottom: 8px; }
            .px-4 { padding-left: 16px; padding-right: 16px; }
            .border-t { border-top: 1px solid #ddd; }
            .border-t-2 { border-top: 2px solid #333; }
            .pt-6 { padding-top: 24px; }
            .bg-green-100 { background-color: #dcfce7; }
            .bg-blue-100 { background-color: #dbeafe; }
            .bg-red-100 { background-color: #fee2e2; }
            .bg-gray-100 { background-color: #f3f4f6; }
            .text-green-800 { color: #166534; }
            .text-blue-800 { color: #1e40af; }
            .text-red-800 { color: #991b1b; }
            .text-gray-800 { color: #1f2937; }
            .rounded-full { border-radius: 9999px; }
            .inline-block { display: inline-block; }
            .w-64 { width: 256px; }
            .flex { display: flex; }
            .justify-between { justify-content: space-between; }
            .justify-end { justify-content: flex-end; }
            .items-start { align-items: flex-start; }
            @media print {
              body { margin: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="invoice-preview">
            ${invoiceHTML}
          </div>
        </body>
        </html>
      `;

      printWindow.document.write(fullHTML);
      printWindow.document.close();

      // Wait for content to load then trigger download
      setTimeout(() => {
        printWindow.print();
        
        // Create a blob and download link for PDF-like functionality
        const blob = new Blob([fullHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `invoice-${invoice.invoiceNumber}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        toast({
          title: "PDF Downloaded",
          description: `Invoice ${invoice.invoiceNumber} has been downloaded.`
        });
      }, 1000);

    } catch (error) {
      console.error('Error downloading PDF:', error);
      toast({
        title: "Error",
        description: "Failed to download PDF. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleEmailInvoice = (invoice: Invoice) => {
    try {
      // Create email content
      const subject = `Invoice ${invoice.invoiceNumber} from Inventory Pro`;
      const body = `Dear ${invoice.customerName},

Please find attached your invoice details:

Invoice Number: ${invoice.invoiceNumber}
Date: ${new Date(invoice.date).toLocaleDateString()}
Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}
Total Amount: $${invoice.total.toFixed(2)}

Items:
${invoice.items.map(item => `- ${item.name}: ${item.quantity} x $${item.price.toFixed(2)} = $${item.total.toFixed(2)}`).join('\n')}

Subtotal: $${invoice.subtotal.toFixed(2)}
Tax (10%): $${invoice.tax.toFixed(2)}
Total: $${invoice.total.toFixed(2)}

${invoice.notes ? `Notes: ${invoice.notes}` : ''}

Thank you for your business!

Best regards,
Inventory Pro Team`;

      // Create mailto link
      const mailtoLink = `mailto:${invoice.customerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      toast({
        title: "Email Client Opened",
        description: `Email draft created for ${invoice.customerEmail}. Please send from your email client.`
      });
      
    } catch (error) {
      console.error('Error creating email:', error);
      toast({
        title: "Error",
        description: "Failed to create email. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handlePrintInvoice = (invoice: Invoice) => {
    try {
      const element = document.getElementById('invoice-preview');
      if (!element) {
        toast({
          title: "Error",
          description: "Invoice preview not found. Please open the invoice preview first.",
          variant: "destructive"
        });
        return;
      }

      // Hide action buttons for printing
      const actionButtons = element.querySelector('.no-print') as HTMLElement;
      if (actionButtons) {
        actionButtons.style.display = 'none';
      }

      // Create print window
      const printWindow = window.open('', '_blank', 'width=800,height=600');
      if (!printWindow) {
        toast({
          title: "Error",
          description: "Unable to open print window. Please check your browser settings.",
          variant: "destructive"
        });
        return;
      }

      const printHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Print Invoice ${invoice.invoiceNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #333; padding: 8px; text-align: left; }
            th { background-color: #f5f5f5; font-weight: bold; }
            .text-right { text-align: right; }
            .text-center { text-align: center; }
            .font-bold { font-weight: bold; }
            .text-3xl { font-size: 24px; margin-bottom: 8px; }
            .text-xl { font-size: 18px; }
            .text-lg { font-size: 16px; margin-bottom: 12px; }
            .mb-8 { margin-bottom: 32px; }
            .mb-6 { margin-bottom: 24px; }
            .mb-3 { margin-bottom: 12px; }
            .mb-2 { margin-bottom: 8px; }
            .mt-6 { margin-top: 24px; }
            .border-t { border-top: 1px solid #333; padding-top: 8px; }
            .border-t-2 { border-top: 2px solid #333; }
            .status-badge { padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: bold; }
            .status-paid { background-color: #dcfce7; color: #166534; }
            .status-sent { background-color: #dbeafe; color: #1e40af; }
            .status-overdue { background-color: #fee2e2; color: #991b1b; }
            .status-draft { background-color: #f3f4f6; color: #1f2937; }
            @media print { 
              body { margin: 0; } 
              .no-print { display: none !important; }
            }
          </style>
        </head>
        <body>
          ${element.innerHTML}
        </body>
        </html>
      `;

      printWindow.document.write(printHTML);
      printWindow.document.close();
      
      // Wait for content to load then print
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
        setTimeout(() => printWindow.close(), 1000);
      }, 500);

      toast({
        title: "Print Started",
        description: `Invoice ${invoice.invoiceNumber} is being printed.`
      });

    } catch (error) {
      console.error('Error printing invoice:', error);
      toast({
        title: "Error", 
        description: "Failed to print invoice. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleDeleteInvoice = (invoiceId: string) => {
    setInvoices(invoices.filter(inv => inv.id !== invoiceId));
    toast({
      title: "Invoice Deleted",
      description: "Invoice has been deleted successfully."
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-green-600 bg-green-100';
      case 'sent': return 'text-blue-600 bg-blue-100';
      case 'overdue': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
              <p className="text-gray-600 mt-1">Manage your invoices and billing</p>
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Invoice
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Invoice</DialogTitle>
                </DialogHeader>
                <InvoiceForm onSubmit={handleCreateInvoice} />
              </DialogContent>
            </Dialog>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex gap-4 items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search invoices..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Invoices Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Invoices</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{invoice.customerName}</div>
                          <div className="text-sm text-gray-500">{invoice.customerEmail}</div>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(invoice.date).toLocaleDateString()}</TableCell>
                      <TableCell>{new Date(invoice.dueDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        </span>
                      </TableCell>
                      <TableCell className="font-medium">${invoice.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedInvoice(invoice);
                              setIsPreviewOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDownloadPDF(invoice)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEmailInvoice(invoice)}
                          >
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handlePrintInvoice(invoice)}
                          >
                            <Printer className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteInvoice(invoice.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Preview Sheet */}
          <Sheet open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
            <SheetContent className="w-full max-w-4xl">
              <SheetHeader>
                <SheetTitle>Invoice Preview</SheetTitle>
              </SheetHeader>
              {selectedInvoice && (
                <InvoicePreview 
                  invoice={selectedInvoice}
                  onDownload={() => handleDownloadPDF(selectedInvoice)}
                  onEmail={() => handleEmailInvoice(selectedInvoice)}
                  onPrint={() => handlePrintInvoice(selectedInvoice)}
                />
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
};

export default Invoices;
