
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface StockItem {
  id: string;
  name: string;
  sku: string;
  currentStock: number;
  unitOfMeasure: string;
}

interface StockAdjustmentFormProps {
  stockItems: StockItem[];
  selectedItem?: StockItem | null;
  onSubmit: (adjustment: { itemId: string; quantity: number; type: 'in' | 'out'; reason: string }) => void;
}

export const StockAdjustmentForm = ({ stockItems, selectedItem, onSubmit }: StockAdjustmentFormProps) => {
  const [formData, setFormData] = useState({
    itemId: '',
    quantity: '',
    type: 'in' as 'in' | 'out',
    reason: ''
  });

  useEffect(() => {
    if (selectedItem) {
      setFormData(prev => ({ ...prev, itemId: selectedItem.id }));
    }
  }, [selectedItem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.itemId || !formData.quantity || !formData.reason) {
      return;
    }

    onSubmit({
      itemId: formData.itemId,
      quantity: parseInt(formData.quantity),
      type: formData.type,
      reason: formData.reason
    });

    setFormData({
      itemId: '',
      quantity: '',
      type: 'in',
      reason: ''
    });
  };

  const selectedStockItem = stockItems.find(item => item.id === formData.itemId);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="item">Select Item *</Label>
        <Select value={formData.itemId} onValueChange={(value) => setFormData(prev => ({ ...prev, itemId: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="Choose an item" />
          </SelectTrigger>
          <SelectContent>
            {stockItems.map(item => (
              <SelectItem key={item.id} value={item.id}>
                {item.name} ({item.sku}) - Current: {item.currentStock} {item.unitOfMeasure}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedStockItem && (
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            Current Stock: <span className="font-medium">{selectedStockItem.currentStock} {selectedStockItem.unitOfMeasure}</span>
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="type">Adjustment Type *</Label>
          <Select value={formData.type} onValueChange={(value: 'in' | 'out') => setFormData(prev => ({ ...prev, type: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="in">Stock In (+)</SelectItem>
              <SelectItem value="out">Stock Out (-)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="quantity">Quantity *</Label>
          <Input
            id="quantity"
            type="number"
            min="1"
            value={formData.quantity}
            onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
            placeholder="Enter quantity"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="reason">Reason *</Label>
        <Textarea
          id="reason"
          value={formData.reason}
          onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
          placeholder="Enter reason for adjustment"
          rows={3}
        />
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="submit">
          {formData.type === 'in' ? 'Add Stock' : 'Remove Stock'}
        </Button>
      </div>
    </form>
  );
};
