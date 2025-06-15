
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-green-600 font-medium">
              {stat.change} from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
