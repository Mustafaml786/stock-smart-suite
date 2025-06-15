import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Users, FileText, TrendingUp, AlertTriangle, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { StockAlerts } from "@/components/dashboard/StockAlerts";
import DashboardHeaderUser from "@/components/layout/DashboardHeaderUser";

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <div className="flex items-center space-x-4">
              <DashboardHeaderUser />
              <Button variant="outline" size="sm" asChild>
                <Link to="/invoices">
                  <FileText className="h-4 w-4 mr-2" />
                  New Invoice
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/items">
                  <Package className="h-4 w-4 mr-2" />
                  Add Item
                </Link>
              </Button>
            </div>
          </div>
        </header>
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          <div className="space-y-6">
            <StatsCards />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Sales Overview
                  </CardTitle>
                  <CardDescription>Monthly sales performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center text-gray-500">
                    Chart placeholder - Connect to database for real data
                  </div>
                </CardContent>
              </Card>
              
              <StockAlerts />
            </div>
            
            <RecentActivity />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
