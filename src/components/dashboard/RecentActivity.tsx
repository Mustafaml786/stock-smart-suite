
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";

const recentActivities = [
  { action: "Invoice #INV-001 created", customer: "John Doe", time: "2 hours ago" },
  { action: "Stock updated", item: "Wireless Mouse", time: "4 hours ago" },
  { action: "New customer added", customer: "ABC Corp", time: "6 hours ago" },
  { action: "Quotation sent", customer: "XYZ Ltd", time: "8 hours ago" },
  { action: "Payment received", invoice: "INV-055", time: "1 day ago" }
];

export const RecentActivity = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Clock className="h-5 w-5 mr-2" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivities.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 pb-3 border-b last:border-b-0">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">{activity.action}</p>
                {activity.customer && (
                  <p className="text-xs text-gray-600">Customer: {activity.customer}</p>
                )}
                {activity.item && (
                  <p className="text-xs text-gray-600">Item: {activity.item}</p>
                )}
                {activity.invoice && (
                  <p className="text-xs text-gray-600">Invoice: {activity.invoice}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
