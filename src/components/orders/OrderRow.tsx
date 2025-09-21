
import { TableRow, TableCell } from "@/components/ui/table";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Order } from "./OrderListPage";
import { Checkbox } from "../ui/CheckBox";


const getStatusColor = (status: Order["status"]) => {
  switch (status) {
    case "In Progress":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400";
    case "Complete":
      return "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400";
    case "Pending":
      return "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400";
    case "Approved":
      return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400";
    case "Rejected":
      return "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400";
    default:
      return "bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400";
  }
};

interface OrderRowProps {
  order: Order;
  selected: boolean;
  setSelectedOrders: (val: string[]) => void;
  selectedOrders: string[];
  delay: number;
}

export default function OrderRow({
  order,
  selected,
  setSelectedOrders,
  selectedOrders,
  delay,
}: OrderRowProps) {
  const handleSelectOrder = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedOrders([...selectedOrders, id]);
    } else {
      setSelectedOrders(selectedOrders.filter((o) => o !== id));
    }
  };

  return (
    <TableRow
      className="hover:bg-muted/50 transition-all duration-200 hover:scale-[1.01] hover:shadow-sm animate-in fade-in-50 slide-in-from-bottom-4"
      style={{ animationDelay: `${delay}ms` }}
    >
      <TableCell>
        <Checkbox
          checked={selected}
          onCheckedChange={(checked: boolean | "indeterminate") =>
            handleSelectOrder(order.id, checked === true)
          }
        />
      </TableCell>
      <TableCell className="font-medium">{order.id}</TableCell>
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8 ring-2 ring-background hover:ring-primary/20 transition-all">
            <AvatarImage src={order.user.avatar} alt={order.user.name} />
            <AvatarFallback>
              {order.user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium">{order.user.name}</span>
        </div>
      </TableCell>
      <TableCell>{order.project}</TableCell>
      <TableCell className="hidden md:table-cell text-muted-foreground">
        {order.address}
      </TableCell>
      <TableCell className="hidden sm:table-cell text-muted-foreground">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" /> {order.date}
        </div>
      </TableCell>
      <TableCell>
        <Badge
          className={cn("font-medium border-0", getStatusColor(order.status))}
        >
          {order.status}
        </Badge>
      </TableCell>
      <TableCell>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 hover:scale-110 transition-transform"
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </TableCell>
    </TableRow>
  );
}
