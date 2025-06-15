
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
        <CardTitle className="flex items-center text-base lg:text-lg">
          <AlertTriangle className="h-4 w-4 lg:h-5 lg:w-5 mr-2 text-red-500" />
          Low Stock Alerts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {lowStockItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-2 lg:p-3 bg-red-50 rounded-lg">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{item.name}</p>
                <p className="text-xs text-gray-600">
                  Stock: {item.stock} (Min: {item.threshold})
                </p>
              </div>
              <Button size="sm" variant="outline" className="ml-2 flex-shrink-0">
                <span className="hidden sm:inline">Reorder</span>
                <span className="sm:hidden">+</span>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
