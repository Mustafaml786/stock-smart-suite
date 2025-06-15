
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Plus, Search, AlertTriangle, TrendingUp, TrendingDown, Package } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { StockAdjustmentForm } from "@/components/stock/StockAdjustmentForm";
import { StockMovementsList } from "@/components/stock/StockMovementsList";
import { useToast } from "@/hooks/use-toast";

interface StockItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  currentStock: number;
  reorderLevel: number;
  unitOfMeasure: string;
  lastUpdated: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

interface StockMovement {
  id: string;
  itemId: string;
  itemName: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reason: string;
  date: string;
  user: string;
}

const mockStockItems: StockItem[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    sku: 'WH001',
    category: 'Electronics',
    currentStock: 45,
    reorderLevel: 10,
    unitOfMeasure: 'Piece',
    lastUpdated: '2024-01-15',
    status: 'in-stock'
  },
  {
    id: '2',
    name: 'USB Cable',
    sku: 'USB001',
    category: 'Electronics',
    currentStock: 2,
    reorderLevel: 15,
    unitOfMeasure: 'Piece',
    lastUpdated: '2024-01-10',
    status: 'low-stock'
  },
  {
    id: '3',
    name: 'Phone Cases',
    sku: 'PC001',
    category: 'Accessories',
    currentStock: 0,
    reorderLevel: 20,
    unitOfMeasure: 'Piece',
    lastUpdated: '2024-01-08',
    status: 'out-of-stock'
  }
];

const mockStockMovements: StockMovement[] = [
  {
    id: '1',
    itemId: '1',
    itemName: 'Wireless Headphones',
    type: 'in',
    quantity: 50,
    reason: 'Stock replenishment',
    date: '2024-01-15',
    user: 'Admin'
  },
  {
    id: '2',
    itemId: '2',
    itemName: 'USB Cable',
    type: 'out',
    quantity: 5,
    reason: 'Sale',
    date: '2024-01-14',
    user: 'Sales Team'
  }
];

const Stock = () => {
  const [stockItems, setStockItems] = useState<StockItem[]>(mockStockItems);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(mockStockMovements);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [isAdjustmentDialogOpen, setIsAdjustmentDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<StockItem | null>(null);
  const { toast } = useToast();

  const categories = ['all', 'Electronics', 'Accessories', 'Clothing', 'Books'];
  const statuses = ['all', 'in-stock', 'low-stock', 'out-of-stock'];

  const filteredStockItems = stockItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      'in-stock': 'bg-green-100 text-green-700',
      'low-stock': 'bg-yellow-100 text-yellow-700',
      'out-of-stock': 'bg-red-100 text-red-700'
    };
    return variants[status as keyof typeof variants] || 'bg-gray-100 text-gray-700';
  };

  const getStockIcon = (status: string) => {
    if (status === 'low-stock' || status === 'out-of-stock') {
      return <AlertTriangle className="h-4 w-4" />;
    }
    return <Package className="h-4 w-4" />;
  };

  const handleStockAdjustment = (adjustment: { itemId: string; quantity: number; type: 'in' | 'out'; reason: string }) => {
    const item = stockItems.find(i => i.id === adjustment.itemId);
    if (!item) return;

    const newQuantity = adjustment.type === 'in' 
      ? item.currentStock + adjustment.quantity
      : Math.max(0, item.currentStock - adjustment.quantity);

    const newStatus = newQuantity === 0 ? 'out-of-stock' : 
                     newQuantity <= item.reorderLevel ? 'low-stock' : 'in-stock';

    setStockItems(prev => prev.map(i => 
      i.id === adjustment.itemId 
        ? { ...i, currentStock: newQuantity, status: newStatus, lastUpdated: new Date().toISOString().split('T')[0] }
        : i
    ));

    const newMovement: StockMovement = {
      id: Date.now().toString(),
      itemId: adjustment.itemId,
      itemName: item.name,
      type: adjustment.type,
      quantity: adjustment.quantity,
      reason: adjustment.reason,
      date: new Date().toISOString().split('T')[0],
      user: 'Current User'
    };

    setStockMovements(prev => [newMovement, ...prev]);

    toast({
      title: "Stock Updated",
      description: `${item.name} stock has been ${adjustment.type === 'in' ? 'increased' : 'decreased'} by ${adjustment.quantity}`,
    });

    setIsAdjustmentDialogOpen(false);
    setSelectedItem(null);
  };

  const openAdjustmentDialog = (item: StockItem) => {
    setSelectedItem(item);
    setIsAdjustmentDialogOpen(true);
  };

  // Calculate statistics
  const totalItems = stockItems.length;
  const lowStockItems = stockItems.filter(item => item.status === 'low-stock').length;
  const outOfStockItems = stockItems.filter(item => item.status === 'out-of-stock').length;
  const totalValue = stockItems.reduce((sum, item) => sum + (item.currentStock * 10), 0); // Assuming $10 per unit

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Stock Management</h1>
            <Dialog open={isAdjustmentDialogOpen} onOpenChange={setIsAdjustmentDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Adjust Stock
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Stock Adjustment</DialogTitle>
                  <DialogDescription>
                    Add or remove stock for inventory items
                  </DialogDescription>
                </DialogHeader>
                <StockAdjustmentForm
                  stockItems={stockItems}
                  selectedItem={selectedItem}
                  onSubmit={handleStockAdjustment}
                />
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Items</CardTitle>
                <Package className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalItems}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Low Stock</CardTitle>
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-yellow-600">{lowStockItems}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Out of Stock</CardTitle>
                <TrendingDown className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{outOfStockItems}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Value</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Stock Overview */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Stock Overview
                  </CardTitle>
                  <CardDescription>
                    Monitor and manage your inventory levels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                        <Input
                          placeholder="Search items..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>
                            {category === 'all' ? 'All Categories' : category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        {statuses.map(status => (
                          <SelectItem key={status} value={status}>
                            {status === 'all' ? 'All Status' : status.replace('-', ' ')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead>SKU</TableHead>
                          <TableHead>Current Stock</TableHead>
                          <TableHead>Reorder Level</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredStockItems.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-gray-500">{item.category}</p>
                              </div>
                            </TableCell>
                            <TableCell>{item.sku}</TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                {getStockIcon(item.status)}
                                <span>{item.currentStock} {item.unitOfMeasure}</span>
                              </div>
                            </TableCell>
                            <TableCell>{item.reorderLevel} {item.unitOfMeasure}</TableCell>
                            <TableCell>
                              <Badge className={getStatusBadge(item.status)}>
                                {item.status.replace('-', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => openAdjustmentDialog(item)}
                              >
                                Adjust
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Stock Movements */}
            <div className="lg:col-span-1">
              <StockMovementsList movements={stockMovements} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Stock;
