import { useState, useEffect } from "react";

import {
  Search,
  Bell,
  Settings,
  Sun,
  Moon,
  Star,
  Menu,

  Clock,
} from "lucide-react";

import Sidebar from "./Sidebar";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import NotificationPanel from "./NotificationsPanel";

interface DashboardLayoutProps {
  children: React.ReactNode;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const DashboardLayout = ({
  children,
  onNavigate,
  currentPage,
}: DashboardLayoutProps) => {
  const [isDark, setIsDark] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle("dark");
    // In a real React app, you would use:
    // localStorage.setItem('theme', newTheme ? 'dark' : 'light')
  };

  const getBreadcrumbText = () => {
    switch (currentPage) {
      case "overview":
        return "eCommerce";
      case "orders":
        return "Order List";
      case "ecommerce":
        return "eCommerce Dashboard";
      case "projects":
        return "Projects";
      case "courses":
        return "Online Courses";
      case "account":
        return "Account Settings";
      case "corporate":
        return "Corporate";
      case "blog":
        return "Blog";
      case "social":
        return "Social Media";
      case "user-overview":
        return "User Profile - Overview";
      case "user-projects":
        return "User Profile - Projects";
      case "campaigns":
        return "Campaigns";
      case "documents":
        return "Documents";
      case "followers":
        return "Followers";
      default:
        return "Dashboard";
    }
  };

  return (
    <div className="flex h-screen bg-background font-inter">
      {/* Desktop Sidebar */}
      <div
        className={cn(
          "hidden md:flex w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex-col transition-all duration-300",
          "hover:shadow-lg"
        )}
      >
        <Sidebar onNavigate={onNavigate} currentPage={currentPage} />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent
          side="left"
          className="w-64 p-0 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700"
        >
          <Sidebar onNavigate={onNavigate} currentPage={currentPage} />
        </SheetContent>
      </Sheet>

      <div className="flex-1 flex flex-col min-w-0 ">
        {/* Header */}
        <header className="h-14 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6 flex items-center justify-between sticky top-0 z-40 dark:bg-[#1c1c1c]">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="md:hidden h-8 w-8 p-0"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-64 p-0 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700"
              >
                <Sidebar onNavigate={onNavigate} currentPage={currentPage} />
              </SheetContent>
            </Sheet>

            <div className="hidden md:flex items-center gap-2">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className=""
              >
                <path
                  d="M6.875 3.75v12.5h-3.75a.625.625 0 0 1-.625-.625V4.375a.625.625 0 0 1 .625-.625z"
                  fill="#1C1C1C"
                  fillOpacity=".1"
                  className="dark:fill-white dark:fill-opacity-10"
                />
                <path
                  d="M16.875 3.125H3.125a1.25 1.25 0 0 0-1.25 1.25v11.25a1.25 1.25 0 0 0 1.25 1.25h13.75a1.25 1.25 0 0 0 1.25-1.25V4.375a1.25 1.25 0 0 0-1.25-1.25m-13.75 8.75h1.25a.625.625 0 1 0 0-1.25h-1.25v-1.25h1.25a.625.625 0 0 0 0-1.25h-1.25v-1.25h1.25a.625.625 0 0 0 0-1.25h-1.25v-1.25H6.25v11.25H3.125zm13.75 3.75H7.5V4.375h9.375z"
                  fill="#1C1C1C"
                  className="dark:fill-white"
                />
              </svg>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 hover:scale-110 transition-transform"
              >
                <Star className="h-4 w-4" />
              </Button>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <span>Dashboards</span>
              <span>/</span>
              <span className="text-foreground">{getBreadcrumbText()}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search"
                className="w-48 md:w-64 pl-9 pr-8 h-9 transition-all duration-200 focus:w-56 md:focus:w-72"
              />
              <kbd className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                ⌘/
              </kbd>
            </div>

            <Button variant="ghost" size="sm" className="sm:hidden h-9 w-9 p-0">
              <Search className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="h-9 w-9 p-0 hover:scale-110 transition-all duration-200 hover:rotate-180"
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex h-9 w-9 p-0 hover:scale-110 transition-transform"
            >
              <Clock className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 p-0 relative hover:scale-110 transition-transform"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell
                className={cn(
                  "h-4 w-4 transition-all duration-200",
                  showNotifications && "animate-pulse"
                )}
              />
              <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-destructive animate-pulse">
                4
              </Badge>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex h-9 w-9 p-0 hover:scale-110 transition-transform"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </header>

        <div className="flex-1 flex min-h-0">
          <main className="flex-1 overflow-auto">
            <div className="animate-in fade-in-50 duration-500">{children}</div>
          </main>

          {showNotifications && (
            <NotificationPanel onClose={() => setShowNotifications(false)} />
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
