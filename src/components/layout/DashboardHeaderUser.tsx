
import React from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

const DashboardHeaderUser = () => {
  const { user, logout } = useAuth();
  return (
    <div className="flex items-center gap-4">
      <span className="text-gray-700 text-sm">Hi, {user}!</span>
      <Button size="sm" variant="ghost" onClick={logout}>
        Logout
      </Button>
    </div>
  );
};
export default DashboardHeaderUser;
