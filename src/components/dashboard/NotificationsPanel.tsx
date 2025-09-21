import { X } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";


const NotificationPanel = ({ onClose }: { onClose: () => void }) => {
  const notifications = [
    {
      id: 1,
      avatar: "/avatar1.svg",
      title: "New Order Received",
      time: "10 minutes ago",
      type: "order",
    },
    {
      id: 2,
      avatar: "/avatar2.svg",
      title: "Bug Report",
      time: "2 hours ago",
      type: "bug",
    },
  ];

  const activities = [
    {
      id: 1,
      avatar: "/avatar1.svg",
      user: "John Doe",
      time: "10 minutes ago",
    },
    {
      id: 2,
      avatar: "/avatar2.svg",
      user: "Jane Smith",
      time: "2 hours ago",
    },
  ];

  const contacts = [
    { name: "John Doe", avatar: "/avatar1.svg" },
    { name: "Jane Smith", avatar: "/avatar2.svg" },
  ];

  return (
    <div
      className={cn(
        "w-80 border-l border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-6 overflow-y-auto dark:bg-[#1c1c1c]",
        "animate-in slide-in-from-right-full duration-300",
        "hidden lg:block"
      )}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Notifications</h3>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Notifications */}
        <div className="space-y-3">
          {notifications.map((notification, index) => (
            <div
              key={notification.id}
              className={cn(
                "flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer",
                "animate-in fade-in-50 slide-in-from-right-full duration-300"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Avatar className="h-8 w-8 ring-2 ring-background">
                <AvatarImage src={notification.avatar || "/placeholder.svg"} />
                <AvatarFallback>
                  {notification.type === "bug" ? "🐛" : "👤"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {notification.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {notification.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Activities */}
        <div>
          <h3 className="font-semibold mb-4">Activities</h3>
          <div className="space-y-3">
            {activities.map((activity, index) => (
              <div
                key={activity.id}
                className={cn(
                  "flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer",
                  "animate-in fade-in-50 slide-in-from-right-full duration-300"
                )}
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                <Avatar className="h-8 w-8 ring-2 ring-background">
                  <AvatarImage src={activity.avatar || "/placeholder.svg"} />
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{activity.user}</p>
                  <p className="text-xs text-muted-foreground">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contacts */}
        <div>
          <h3 className="font-semibold mb-4">Contacts</h3>
          <div className="space-y-3">
            {contacts.map((contact, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer",
                  "animate-in fade-in-50 slide-in-from-right-full duration-300"
                )}
                style={{ animationDelay: `${(index + 4) * 100}ms` }}
              >
                <Avatar className="h-8 w-8 ring-2 ring-background">
                  <AvatarImage src={contact.avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {contact.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{contact.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;
