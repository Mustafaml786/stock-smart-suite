
import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Plus, Eye, Download, Mail, Printer, Trash2, Search } from 'lucide-react';
import { QuotationForm } from '@/components/quotations/QuotationForm';
import { QuotationPreview } from '@/components/quotations/QuotationPreview';
import { useToast } from '@/hooks/use-toast';

interface Quotation {
  id: string;
  quotationNumber: string;
  customerName: string;
  customerEmail: string;
  customerAddress?: string;
  date: string;
  validUntil: string;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';
  subtotal: number;
  tax: number;
  total: number;
  items: QuotationItem[];
  notes?: string;
}

interface QuotationItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  price: number;
  total: number;
}

const Quotations = () => {
  const { toast } = useToast();
  const [quotations, setQuotations] = useState<Quotation[]>([
    {
      id: '1',
      quotationNumber: 'QUO-001',
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      date: '2024-01-15',
      validUntil: '2024-02-15',
      status: 'sent',
      subtotal: 1000,
      tax: 100,
      total: 1100,
      items: [
        { id: '1', name: 'Product A', description: 'High quality product', quantity: 2, price: 500, total: 1000 }
      ],
      notes: 'This quotation is valid for 30 days.'
    },
    {
      id: '2',
      quotationNumber: 'QUO-002',
      customerName: 'Jane Smith',
      customerEmail: 'jane@example.com',
      date: '2024-01-20',
      validUntil: '2024-02-20',
      status: 'accepted',
      subtotal: 750,
      tax: 75,
      total: 825,
      items: [
        { id: '1', name: 'Product B', description: 'Premium service', quantity: 1, price: 750, total: 750 }
      ]
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuotation, setSelectedQuotation] = useState<Quotation | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const filteredQuotations = quotations.filter(quotation =>
    quotation.quotationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    quotation.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateQuotation = (quotationData: Omit<Quotation, 'id'>) => {
    const newQuotation: Quotation = {
      ...quotationData,
      id: Date.now().toString()
    };
    setQuotations([...quotations, newQuotation]);
    setIsCreateDialogOpen(false);
    toast({
      title: "Quotation Created",
      description: `Quotation ${newQuotation.quotationNumber} has been created successfully.`
    });
  };

  const handleDownloadPDF = (quotation: Quotation) => {
    try {
      const element = document.getElementById('quotation-preview');
      if (!element) {
        toast({
          title: "Error",
          description: "Quotation preview not found. Please open the quotation preview first.",
          variant: "destructive"
        });
        return;
      }

      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        toast({
          title: "Error", 
          description: "Unable to open print window. Please check your browser settings.",
          variant: "destructive"
        });
        return;
      }

      const quotationHTML = element.innerHTML;
      
      const fullHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Quotation ${quotation.quotationNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .quotation-preview { max-width: 800px; margin: 0 auto; }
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
            .bg-yellow-100 { background-color: #fef3c7; }
            .text-green-800 { color: #166534; }
            .text-blue-800 { color: #1e40af; }
            .text-red-800 { color: #991b1b; }
            .text-gray-800 { color: #1f2937; }
            .text-yellow-800 { color: #92400e; }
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
          <div class="quotation-preview">
            ${quotationHTML}
          </div>
        </body>
        </html>
      `;

      printWindow.document.write(fullHTML);
      printWindow.document.close();

      setTimeout(() => {
        printWindow.print();
        
        const blob = new Blob([fullHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `quotation-${quotation.quotationNumber}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        toast({
          title: "PDF Downloaded",
          description: `Quotation ${quotation.quotationNumber} has been downloaded.`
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

  const handleEmailQuotation = (quotation: Quotation) => {
    try {
      const subject = `Quotation ${quotation.quotationNumber} from Inventory Pro`;
      const body = `Dear ${quotation.customerName},

Please find your quotation details below:

Quotation Number: ${quotation.quotationNumber}
Date: ${new Date(quotation.date).toLocaleDateString()}
Valid Until: ${new Date(quotation.validUntil).toLocaleDateString()}
Total Amount: $${quotation.total.toFixed(2)}

Items:
${quotation.items.map(item => `- ${item.name}: ${item.quantity} x $${item.price.toFixed(2)} = $${item.total.toFixed(2)}`).join('\n')}

Subtotal: $${quotation.subtotal.toFixed(2)}
Tax (10%): $${quotation.tax.toFixed(2)}
Total: $${quotation.total.toFixed(2)}

${quotation.notes ? `Notes: ${quotation.notes}` : ''}

This quotation is valid until ${new Date(quotation.validUntil).toLocaleDateString()}.

Thank you for considering our services!

Best regards,
Inventory Pro Team`;

      const mailtoLink = `mailto:${quotation.customerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      
      window.location.href = mailtoLink;
      
      toast({
        title: "Email Client Opened",
        description: `Email draft created for ${quotation.customerEmail}. Please send from your email client.`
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

  const handlePrintQuotation = (quotation: Quotation) => {
    try {
      const element = document.getElementById('quotation-preview');
      if (!element) {
        toast({
          title: "Error",
          description: "Quotation preview not found. Please open the quotation preview first.",
          variant: "destructive"
        });
        return;
      }

      const actionButtons = element.querySelector('.no-print') as HTMLElement;
      if (actionButtons) {
        actionButtons.style.display = 'none';
      }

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
          <title>Print Quotation ${quotation.quotationNumber}</title>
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
      
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
        setTimeout(() => printWindow.close(), 1000);
      }, 500);

      toast({
        title: "Print Started",
        description: `Quotation ${quotation.quotationNumber} is being printed.`
      });

    } catch (error) {
      console.error('Error printing quotation:', error);
      toast({
        title: "Error", 
        description: "Failed to print quotation. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleDeleteQuotation = (quotationId: string) => {
    setQuotations(quotations.filter(quot => quot.id !== quotationId));
    toast({
      title: "Quotation Deleted",
      description: "Quotation has been deleted successfully."
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'text-green-600 bg-green-100';
      case 'sent': return 'text-blue-600 bg-blue-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      case 'expired': return 'text-yellow-600 bg-yellow-100';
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
              <h1 className="text-3xl font-bold text-gray-900">Quotations</h1>
              <p className="text-gray-600 mt-1">Manage your quotations and estimates</p>
            </div>
            
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Quotation
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Quotation</DialogTitle>
                </DialogHeader>
                <QuotationForm onSubmit={handleCreateQuotation} />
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
                    placeholder="Search quotations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quotations Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Quotations</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Quotation #</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Valid Until</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredQuotations.map((quotation) => (
                    <TableRow key={quotation.id}>
                      <TableCell className="font-medium">{quotation.quotationNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{quotation.customerName}</div>
                          <div className="text-sm text-gray-500">{quotation.customerEmail}</div>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(quotation.date).toLocaleDateString()}</TableCell>
                      <TableCell>{new Date(quotation.validUntil).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(quotation.status)}`}>
                          {quotation.status.charAt(0).toUpperCase() + quotation.status.slice(1)}
                        </span>
                      </TableCell>
                      <TableCell className="font-medium">${quotation.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedQuotation(quotation);
                              setIsPreviewOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDownloadPDF(quotation)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEmailQuotation(quotation)}
                          >
                            <Mail className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handlePrintQuotation(quotation)}
                          >
                            <Printer className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteQuotation(quotation.id)}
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
                <SheetTitle>Quotation Preview</SheetTitle>
              </SheetHeader>
              {selectedQuotation && (
                <QuotationPreview 
                  quotation={selectedQuotation}
                  onDownload={() => handleDownloadPDF(selectedQuotation)}
                  onEmail={() => handleEmailQuotation(selectedQuotation)}
                  onPrint={() => handlePrintQuotation(selectedQuotation)}
                />
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
};

export default Quotations;
