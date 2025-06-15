
import React from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "lucide-react";

const DashboardHeaderUser = () => {
  const { user, logout } = useAuth();
  
  const getInitials = (email: string) => {
    return email.split('@')[0].substring(0, 2).toUpperCase();
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <Avatar className="h-8 w-8">
          <AvatarImage src="" alt={user || "User"} />
          <AvatarFallback className="bg-primary text-primary-foreground">
            {user ? getInitials(user) : <User className="h-4 w-4" />}
          </AvatarFallback>
        </Avatar>
        <span className="text-gray-700 text-sm font-medium">{user}</span>
      </div>
      <Button size="sm" variant="ghost" onClick={logout}>
        Logout
      </Button>
    </div>
  );
};

export default DashboardHeaderUser;
