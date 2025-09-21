
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Menu,
  Search,
  Sun,
  Moon,
  Clock,
  Bell,
  Settings,
  MoreHorizontal,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Breadcrumbs from "./Breadcrumbs";

interface HeaderProps {
  isDark: boolean;
  toggleTheme: () => void;
  currentPage: string;
  setSidebarOpen: (val: boolean) => void;
  showNotifications: boolean;
  setShowNotifications: (val: boolean) => void;
}

export default function Header({
  isDark,
  toggleTheme,
  currentPage,
  setSidebarOpen,
  showNotifications,
  setShowNotifications,
}: HeaderProps) {
  return (
    <header className="h-14 border-b bg-background flex items-center justify-between px-4 md:px-6">
      {/* Left */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden h-8 w-8 p-0"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="h-4 w-4" />
        </Button>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Star className="h-4 w-4" />
          </Button>
        </div>

        <Breadcrumbs currentPage={currentPage} />
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Search */}
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search" className="w-48 md:w-64 pl-9 h-9" />
        </div>

        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleTheme}
          className="h-9 w-9 p-0"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="sm"
          className="h-9 w-9 p-0 relative"
          onClick={() => setShowNotifications(!showNotifications)}
        >
          <Bell
            className={cn("h-4 w-4", showNotifications && "animate-pulse")}
          />
          <Badge className="absolute -top-1 -right-1 h-4 w-4 text-xs bg-destructive">
            4
          </Badge>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="hidden md:flex h-9 w-9 p-0"
        >
          <Clock className="h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="hidden md:flex h-9 w-9 p-0"
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
