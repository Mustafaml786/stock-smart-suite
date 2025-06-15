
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
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="lg:hidden">
                <Sidebar />
              </div>
              <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-2 lg:space-x-4">
              <DashboardHeaderUser />
              <div className="hidden sm:flex items-center space-x-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/invoices">
                    <FileText className="h-4 w-4 mr-2" />
                    <span className="hidden md:inline">New Invoice</span>
                  </Link>
                </Button>
                <Button size="sm" asChild>
                  <Link to="/items">
                    <Package className="h-4 w-4 mr-2" />
                    <span className="hidden md:inline">Add Item</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </header>
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 lg:p-6">
          <div className="space-y-4 lg:space-y-6">
            <StatsCards />
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-base lg:text-lg">
                    <TrendingUp className="h-4 w-4 lg:h-5 lg:w-5 mr-2" />
                    Sales Overview
                  </CardTitle>
                  <CardDescription className="text-sm">Monthly sales performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] lg:h-[300px] flex items-center justify-center text-gray-500 text-sm lg:text-base">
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
