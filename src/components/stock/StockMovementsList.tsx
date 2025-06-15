
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, RotateCcw } from "lucide-react";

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

interface StockMovementsListProps {
  movements: StockMovement[];
}

export const StockMovementsList = ({ movements }: StockMovementsListProps) => {
  const getMovementIcon = (type: string) => {
    switch (type) {
      case 'in':
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'out':
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      case 'adjustment':
        return <RotateCcw className="h-4 w-4 text-blue-600" />;
      default:
        return <RotateCcw className="h-4 w-4 text-gray-600" />;
    }
  };

  const getMovementBadge = (type: string) => {
    const variants = {
      'in': 'bg-green-100 text-green-700',
      'out': 'bg-red-100 text-red-700',
      'adjustment': 'bg-blue-100 text-blue-700'
    };
    return variants[type as keyof typeof variants] || 'bg-gray-100 text-gray-700';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Recent Stock Movements</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {movements.slice(0, 10).map((movement) => (
            <div key={movement.id} className="flex items-start space-x-3 p-3 border rounded-lg">
              <div className="flex-shrink-0">
                {getMovementIcon(movement.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium truncate">{movement.itemName}</p>
                  <Badge className={getMovementBadge(movement.type)}>
                    {movement.type === 'in' ? '+' : '-'}{movement.quantity}
                  </Badge>
                </div>
                <p className="text-xs text-gray-500 mb-1">{movement.reason}</p>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{movement.date}</span>
                  <span>{movement.user}</span>
                </div>
              </div>
            </div>
          ))}
          
          {movements.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>No stock movements yet</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
