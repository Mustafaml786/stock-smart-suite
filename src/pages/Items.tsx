import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, Plus, Search, Edit, Trash2, Upload, Image } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";

interface Item {
  id: string;
  name: string;
  description: string;
  category: string;
  sku: string;
  barcode: string;
  unitOfMeasure: string;
  costPrice: number;
  sellingPrice: number;
  wholesalePrice: number;
  retailPrice: number;
  taxRate: number;
  stock: number;
  reorderLevel: number;
  image: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

const defaultCategories = [
  'Electronics',
  'Clothing',
  'Books',
  'Home & Garden',
  'Sports',
  'Automotive',
  'Health & Beauty',
  'Toys & Games'
];

const unitsOfMeasure = [
  'Piece',
  'Kilogram',
  'Gram',
  'Liter',
  'Meter',
  'Centimeter',
  'Box',
  'Pack'
];

const mockItems: Item[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'High-quality Bluetooth headphones with noise cancellation',
    category: 'Electronics',
    sku: 'WH001',
    barcode: '1234567890123',
    unitOfMeasure: 'Piece',
    costPrice: 80,
    sellingPrice: 120,
    wholesalePrice: 100,
    retailPrice: 120,
    taxRate: 18,
    stock: 45,
    reorderLevel: 10,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'USB Cable',
    description: 'USB-C to USB-A cable, 1 meter length',
    category: 'Electronics',
    sku: 'USB001',
    barcode: '1234567890124',
    unitOfMeasure: 'Piece',
    costPrice: 5,
    sellingPrice: 15,
    wholesalePrice: 10,
    retailPrice: 15,
    taxRate: 18,
    stock: 2,
    reorderLevel: 15,
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400',
    status: 'active',
    createdAt: '2024-01-10'
  }
];

const Items = () => {
  const [items, setItems] = useState<Item[]>(mockItems);
  const [categories, setCategories] = useState<string[]>(defaultCategories);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    sku: '',
    barcode: '',
    unitOfMeasure: '',
    costPrice: '',
    sellingPrice: '',
    wholesalePrice: '',
    retailPrice: '',
    taxRate: '',
    stock: '',
    reorderLevel: '',
    image: '',
    status: 'active' as 'active' | 'inactive'
  });

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddCategory = () => {
    if (newCategoryName.trim() && !categories.includes(newCategoryName.trim())) {
      const updatedCategories = [...categories, newCategoryName.trim()];
      setCategories(updatedCategories);
      setFormData(prev => ({ ...prev, category: newCategoryName.trim() }));
      setNewCategoryName('');
      setIsAddingCategory(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: '',
      sku: '',
      barcode: '',
      unitOfMeasure: '',
      costPrice: '',
      sellingPrice: '',
      wholesalePrice: '',
      retailPrice: '',
      taxRate: '',
      stock: '',
      reorderLevel: '',
      image: '',
      status: 'active'
    });
  };

  const handleAddItem = () => {
    const newItem: Item = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      category: formData.category,
      sku: formData.sku,
      barcode: formData.barcode,
      unitOfMeasure: formData.unitOfMeasure,
      costPrice: parseFloat(formData.costPrice) || 0,
      sellingPrice: parseFloat(formData.sellingPrice) || 0,
      wholesalePrice: parseFloat(formData.wholesalePrice) || 0,
      retailPrice: parseFloat(formData.retailPrice) || 0,
      taxRate: parseFloat(formData.taxRate) || 0,
      stock: parseInt(formData.stock) || 0,
      reorderLevel: parseInt(formData.reorderLevel) || 0,
      image: formData.image || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400',
      status: formData.status,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setItems(prev => [...prev, newItem]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditItem = (item: Item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      category: item.category,
      sku: item.sku,
      barcode: item.barcode,
      unitOfMeasure: item.unitOfMeasure,
      costPrice: item.costPrice.toString(),
      sellingPrice: item.sellingPrice.toString(),
      wholesalePrice: item.wholesalePrice.toString(),
      retailPrice: item.retailPrice.toString(),
      taxRate: item.taxRate.toString(),
      stock: item.stock.toString(),
      reorderLevel: item.reorderLevel.toString(),
      image: item.image,
      status: item.status
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdateItem = () => {
    if (!editingItem) return;

    const updatedItem: Item = {
      ...editingItem,
      name: formData.name,
      description: formData.description,
      category: formData.category,
      sku: formData.sku,
      barcode: formData.barcode,
      unitOfMeasure: formData.unitOfMeasure,
      costPrice: parseFloat(formData.costPrice) || 0,
      sellingPrice: parseFloat(formData.sellingPrice) || 0,
      wholesalePrice: parseFloat(formData.wholesalePrice) || 0,
      retailPrice: parseFloat(formData.retailPrice) || 0,
      taxRate: parseFloat(formData.taxRate) || 0,
      stock: parseInt(formData.stock) || 0,
      reorderLevel: parseInt(formData.reorderLevel) || 0,
      image: formData.image,
      status: formData.status
    };

    setItems(prev => prev.map(item => item.id === editingItem.id ? updatedItem : item));
    setIsEditDialogOpen(false);
    setEditingItem(null);
    resetForm();
  };

  const handleDeleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const CategorySelect = () => (
    <div className="space-y-2">
      <Label htmlFor="category">Category *</Label>
      {isAddingCategory ? (
        <div className="space-y-2">
          <Input
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Enter new category name"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleAddCategory();
              }
            }}
          />
          <div className="flex space-x-2">
            <Button size="sm" onClick={handleAddCategory}>
              Add
            </Button>
            <Button size="sm" variant="outline" onClick={() => {
              setIsAddingCategory(false);
              setNewCategoryName('');
            }}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <Select value={formData.category} onValueChange={(value) => {
          if (value === 'add-new') {
            setIsAddingCategory(true);
          } else {
            handleInputChange('category', value);
          }
        }}>
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(category => (
              <SelectItem key={category} value={category}>{category}</SelectItem>
            ))}
            <SelectItem value="add-new" className="text-blue-600 font-medium">
              <Plus className="h-4 w-4 mr-2" />
              Add New Category
            </SelectItem>
          </SelectContent>
        </Select>
      )}
    </div>
  );

  const ItemForm = ({ isEdit = false }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto">
      <div className="space-y-2">
        <Label htmlFor="name">Item Name *</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          placeholder="Enter item name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="sku">SKU *</Label>
        <Input
          id="sku"
          value={formData.sku}
          onChange={(e) => handleInputChange('sku', e.target.value)}
          placeholder="Enter SKU"
        />
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Enter item description"
          rows={3}
        />
      </div>

      <CategorySelect />

      <div className="space-y-2">
        <Label htmlFor="unitOfMeasure">Unit of Measure *</Label>
        <Select value={formData.unitOfMeasure} onValueChange={(value) => handleInputChange('unitOfMeasure', value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select unit" />
          </SelectTrigger>
          <SelectContent>
            {unitsOfMeasure.map(unit => (
              <SelectItem key={unit} value={unit}>{unit}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="barcode">Barcode</Label>
        <Input
          id="barcode"
          value={formData.barcode}
          onChange={(e) => handleInputChange('barcode', e.target.value)}
          placeholder="Enter barcode"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="taxRate">Tax Rate (%)</Label>
        <Input
          id="taxRate"
          type="number"
          value={formData.taxRate}
          onChange={(e) => handleInputChange('taxRate', e.target.value)}
          placeholder="0"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="costPrice">Cost Price</Label>
        <Input
          id="costPrice"
          type="number"
          value={formData.costPrice}
          onChange={(e) => handleInputChange('costPrice', e.target.value)}
          placeholder="0.00"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="sellingPrice">Selling Price *</Label>
        <Input
          id="sellingPrice"
          type="number"
          value={formData.sellingPrice}
          onChange={(e) => handleInputChange('sellingPrice', e.target.value)}
          placeholder="0.00"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="wholesalePrice">Wholesale Price</Label>
        <Input
          id="wholesalePrice"
          type="number"
          value={formData.wholesalePrice}
          onChange={(e) => handleInputChange('wholesalePrice', e.target.value)}
          placeholder="0.00"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="retailPrice">Retail Price</Label>
        <Input
          id="retailPrice"
          type="number"
          value={formData.retailPrice}
          onChange={(e) => handleInputChange('retailPrice', e.target.value)}
          placeholder="0.00"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="stock">Initial Stock</Label>
        <Input
          id="stock"
          type="number"
          value={formData.stock}
          onChange={(e) => handleInputChange('stock', e.target.value)}
          placeholder="0"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="reorderLevel">Reorder Level</Label>
        <Input
          id="reorderLevel"
          type="number"
          value={formData.reorderLevel}
          onChange={(e) => handleInputChange('reorderLevel', e.target.value)}
          placeholder="0"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select value={formData.status} onValueChange={(value: 'active' | 'inactive') => handleInputChange('status', value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="image">Image URL</Label>
        <div className="flex space-x-2">
          <Input
            id="image"
            value={formData.image}
            onChange={(e) => handleInputChange('image', e.target.value)}
            placeholder="Enter image URL or upload"
          />
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Items</h1>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle>Add New Item</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to add a new item to your inventory.
                  </DialogDescription>
                </DialogHeader>
                <ItemForm />
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddItem}>Add Item</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Package className="h-5 w-5 mr-2" />
                Item Management
              </CardTitle>
              <CardDescription>
                Manage your inventory items, pricing, and stock levels
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                    <Input
                      placeholder="Search items, SKU, or category..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Image</TableHead>
                      <TableHead>Item Name</TableHead>
                      <TableHead>SKU</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Selling Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                            {item.image ? (
                              <img 
                                src={item.image} 
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Image className="h-6 w-6 text-gray-400" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-gray-500">{item.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>{item.sku}</TableCell>
                        <TableCell>{item.category}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            item.stock <= item.reorderLevel
                              ? 'bg-red-100 text-red-700'
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {item.stock} {item.unitOfMeasure}
                          </span>
                        </TableCell>
                        <TableCell>${item.sellingPrice.toFixed(2)}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            item.status === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {item.status}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditItem(item)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteItem(item.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Edit Item</DialogTitle>
            <DialogDescription>
              Update the item details below.
            </DialogDescription>
          </DialogHeader>
          <ItemForm isEdit={true} />
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateItem}>Update Item</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Items;
