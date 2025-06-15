
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, Mail, Printer } from 'lucide-react';

interface QuotationItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  price: number;
  total: number;
}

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

interface QuotationPreviewProps {
  quotation: Quotation;
  onDownload: () => void;
  onEmail: () => void;
  onPrint: () => void;
}

export const QuotationPreview: React.FC<QuotationPreviewProps> = ({
  quotation,
  onDownload,
  onEmail,
  onPrint
}) => {
  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="flex gap-2 justify-end no-print">
        <Button variant="outline" onClick={onDownload}>
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
        <Button variant="outline" onClick={onEmail}>
          <Mail className="h-4 w-4 mr-2" />
          Email
        </Button>
        <Button variant="outline" onClick={onPrint}>
          <Printer className="h-4 w-4 mr-2" />
          Print
        </Button>
      </div>

      {/* Quotation Preview */}
      <Card>
        <CardContent className="p-8">
          <div className="quotation-preview" id="quotation-preview">
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">QUOTATION</h1>
                <div className="text-sm text-gray-600">
                  <p>Quotation Number: {quotation.quotationNumber}</p>
                  <p>Date: {new Date(quotation.date).toLocaleDateString()}</p>
                  <p>Valid Until: {new Date(quotation.validUntil).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="text-right">
                <h2 className="text-xl font-semibold text-gray-900">Inventory Pro</h2>
                <div className="text-sm text-gray-600 mt-2">
                  <p>123 Business Street</p>
                  <p>Business City, BC 12345</p>
                  <p>Phone: (555) 123-4567</p>
                  <p>Email: info@inventorypro.com</p>
                </div>
              </div>
            </div>

            {/* Customer Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Quote For:</h3>
              <div className="text-sm text-gray-700">
                <p className="font-medium">{quotation.customerName}</p>
                <p>{quotation.customerEmail}</p>
                {quotation.customerAddress && <p>{quotation.customerAddress}</p>}
              </div>
            </div>

            {/* Items Table */}
            <div className="mb-8">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left">Item</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
                    <th className="border border-gray-300 px-4 py-2 text-center">Qty</th>
                    <th className="border border-gray-300 px-4 py-2 text-right">Price</th>
                    <th className="border border-gray-300 px-4 py-2 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {quotation.items.map((item) => (
                    <tr key={item.id}>
                      <td className="border border-gray-300 px-4 py-2 font-medium">{item.name}</td>
                      <td className="border border-gray-300 px-4 py-2">{item.description}</td>
                      <td className="border border-gray-300 px-4 py-2 text-center">{item.quantity}</td>
                      <td className="border border-gray-300 px-4 py-2 text-right">${item.price.toFixed(2)}</td>
                      <td className="border border-gray-300 px-4 py-2 text-right">${item.total.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end mb-8">
              <div className="w-64">
                <div className="flex justify-between py-2 border-b">
                  <span>Subtotal:</span>
                  <span>${quotation.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span>Tax (10%):</span>
                  <span>${quotation.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between py-2 text-lg font-bold border-t-2 border-gray-800">
                  <span>Total:</span>
                  <span>${quotation.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {quotation.notes && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Notes:</h3>
                <p className="text-sm text-gray-700">{quotation.notes}</p>
              </div>
            )}

            {/* Terms & Conditions */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Terms & Conditions:</h3>
              <div className="text-sm text-gray-700">
                <p>• This quotation is valid until {new Date(quotation.validUntil).toLocaleDateString()}</p>
                <p>• Prices are subject to change without notice after expiry date</p>
                <p>• Payment terms: 50% advance, balance on completion</p>
                <p>• Delivery charges may apply based on location</p>
              </div>
            </div>

            {/* Status Badge */}
            <div className="mt-6 text-center">
              <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                quotation.status === 'accepted' ? 'bg-green-100 text-green-800' :
                quotation.status === 'sent' ? 'bg-blue-100 text-blue-800' :
                quotation.status === 'rejected' ? 'bg-red-100 text-red-800' :
                quotation.status === 'expired' ? 'bg-yellow-100 text-yellow-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                Status: {quotation.status.toUpperCase()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
