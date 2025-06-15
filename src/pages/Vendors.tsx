
import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Plus, Edit, Trash2, Phone, Mail, MapPin, Truck, Building2 } from "lucide-react";
import { VendorForm } from "@/components/vendors/VendorForm";
import { useToast } from "@/hooks/use-toast";

interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  status: 'active' | 'inactive';
  contactPerson: string;
  taxId: string;
  paymentTerms: string;
  category: string;
  totalPurchases: number;
  totalAmount: number;
  lastPurchaseDate: string;
  createdAt: string;
}

const mockVendors: Vendor[] = [
  {
    id: '1',
    name: 'Tech Supplies Inc',
    email: 'orders@techsupplies.com',
    phone: '+1 (555) 123-4567',
    company: 'Tech Supplies Inc',
    address: '123 Industrial Blvd',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    country: 'USA',
    status: 'active',
    contactPerson: 'John Manager',
    taxId: 'TAX123456',
    paymentTerms: 'Net 30',
    category: 'Electronics',
    totalPurchases: 25,
    totalAmount: 125000,
    lastPurchaseDate: '2024-06-10',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Office Solutions Ltd',
    email: 'sales@officesolutions.com',
    phone: '+1 (555) 987-6543',
    company: 'Office Solutions Ltd',
    address: '456 Business Park',
    city: 'Austin',
    state: 'TX',
    zipCode: '73301',
    country: 'USA',
    status: 'active',
    contactPerson: 'Sarah Sales',
    taxId: 'TAX789012',
    paymentTerms: 'Net 15',
    category: 'Office Supplies',
    totalPurchases: 18,
    totalAmount: 67000,
    lastPurchaseDate: '2024-06-08',
    createdAt: '2024-02-20'
  },
  {
    id: '3',
    name: 'Manufacturing Corp',
    email: 'procurement@manufacturing.com',
    phone: '+1 (555) 456-7890',
    company: 'Manufacturing Corp',
    address: '789 Factory St',
    city: 'Detroit',
    state: 'MI',
    zipCode: '48201',
    country: 'USA',
    status: 'inactive',
    contactPerson: 'Mike Procurement',
    taxId: 'TAX345678',
    paymentTerms: 'Net 45',
    category: 'Raw Materials',
    totalPurchases: 5,
    totalAmount: 15000,
    lastPurchaseDate: '2024-04-15',
    createdAt: '2024-03-10'
  }
];

const Vendors = () => {
  const [vendors, setVendors] = useState<Vendor[]>(mockVendors);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();

  const filteredVendors = vendors.filter(vendor =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddVendor = () => {
    setSelectedVendor(null);
    setIsEditing(false);
    setIsFormOpen(true);
  };

  const handleEditVendor = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setIsEditing(true);
    setIsFormOpen(true);
  };

  const handleDeleteVendor = (vendorId: string) => {
    setVendors(prev => prev.filter(v => v.id !== vendorId));
    toast({
      title: "Vendor deleted",
      description: "Vendor has been successfully deleted.",
    });
  };

  const handleSaveVendor = (vendorData: Omit<Vendor, 'id' | 'totalPurchases' | 'totalAmount' | 'lastPurchaseDate' | 'createdAt'>) => {
    if (isEditing && selectedVendor) {
      setVendors(prev => prev.map(v => 
        v.id === selectedVendor.id 
          ? { ...v, ...vendorData }
          : v
      ));
      toast({
        title: "Vendor updated",
        description: "Vendor information has been successfully updated.",
      });
    } else {
      const newVendor: Vendor = {
        ...vendorData,
        id: Date.now().toString(),
        totalPurchases: 0,
        totalAmount: 0,
        lastPurchaseDate: '',
        createdAt: new Date().toISOString().split('T')[0]
      };
      setVendors(prev => [...prev, newVendor]);
      toast({
        title: "Vendor added",
        description: "New vendor has been successfully added.",
      });
    }
    setIsFormOpen(false);
  };

  const totalVendors = vendors.length;
  const activeVendors = vendors.filter(v => v.status === 'active').length;
  const totalSpent = vendors.reduce((sum, v) => sum + v.totalAmount, 0);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Vendors</h1>
          <p className="text-gray-600 mt-2">Manage your vendor relationships and suppliers</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Vendors</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalVendors}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Vendors</CardTitle>
              <Truck className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeVendors}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <span className="text-sm text-muted-foreground">$</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalSpent.toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAddVendor} className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Vendor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {isEditing ? 'Edit Vendor' : 'Add New Vendor'}
                </DialogTitle>
              </DialogHeader>
              <VendorForm
                vendor={selectedVendor}
                onSave={handleSaveVendor}
                onCancel={() => setIsFormOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Vendors Table */}
        <Card>
          <CardHeader>
            <CardTitle>Vendors List</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Contact Person</TableHead>
                  <TableHead>Contact Info</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Purchases</TableHead>
                  <TableHead>Total Amount</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVendors.map((vendor) => (
                  <TableRow key={vendor.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{vendor.name}</div>
                        <div className="text-sm text-gray-500">ID: {vendor.id}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{vendor.contactPerson}</div>
                      <div className="text-sm text-gray-500">{vendor.paymentTerms}</div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-sm">
                          <Mail className="h-3 w-3" />
                          {vendor.email}
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Phone className="h-3 w-3" />
                          {vendor.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <MapPin className="h-3 w-3" />
                        {vendor.city}, {vendor.state}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {vendor.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={vendor.status === 'active' ? 'default' : 'secondary'}
                        className={vendor.status === 'active' ? 'bg-green-100 text-green-700' : ''}
                      >
                        {vendor.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{vendor.totalPurchases}</TableCell>
                    <TableCell>${vendor.totalAmount.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditVendor(vendor)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteVendor(vendor.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            {filteredVendors.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Building2 className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No vendors found</p>
                {searchTerm && (
                  <p className="text-sm">Try adjusting your search terms</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Vendors;
