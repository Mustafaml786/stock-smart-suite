
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

const lowStockItems = [
  { name: "Wireless Headphones", stock: 5, threshold: 10 },
  { name: "USB Cables", stock: 2, threshold: 15 },
  { name: "Phone Cases", stock: 8, threshold: 20 },
  { name: "Laptop Chargers", stock: 3, threshold: 12 }
];

export const StockAlerts = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <AlertTriangle className="h-5 w-5 mr-2 text-red-500" />
          Low Stock Alerts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {lowStockItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div>
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-xs text-gray-600">
                  Stock: {item.stock} (Min: {item.threshold})
                </p>
              </div>
              <Button size="sm" variant="outline">
                Reorder
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
