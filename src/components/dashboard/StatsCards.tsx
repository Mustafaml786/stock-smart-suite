
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, DollarSign, Users, AlertTriangle } from "lucide-react";

const statsData = [
  {
    title: "Total Items",
    value: "1,234",
    change: "+12%",
    icon: Package,
    color: "text-blue-600"
  },
  {
    title: "Monthly Revenue",
    value: "$45,678",
    change: "+8%",
    icon: DollarSign,
    color: "text-green-600"
  },
  {
    title: "Active Customers",
    value: "856",
    change: "+3%",
    icon: Users,
    color: "text-purple-600"
  },
  {
    title: "Low Stock Items",
    value: "23",
    change: "-5%",
    icon: AlertTriangle,
    color: "text-red-600"
  }
];

export const StatsCards = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
      {statsData.map((stat) => (
        <Card key={stat.title} className="p-3 lg:p-6">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs lg:text-sm font-medium text-gray-600 truncate">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-3 w-3 lg:h-4 lg:w-4 ${stat.color} flex-shrink-0`} />
          </CardHeader>
          <CardContent className="p-0">
            <div className="text-lg lg:text-2xl font-bold truncate">{stat.value}</div>
            <p className="text-xs text-green-600 font-medium">
              {stat.change} from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
