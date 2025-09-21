import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import OrderRow from "./OrderRow";
import type { Order } from "./OrderListPage";
import { Checkbox } from "../ui/CheckBox";

interface OrdersTableProps {
  filteredOrders: Order[];
  selectedOrders: string[];
  setSelectedOrders: (val: string[]) => void;
}

export default function OrdersTable({
  filteredOrders,
  selectedOrders,
  setSelectedOrders,
}: OrdersTableProps) {
  const isAllSelected =
    selectedOrders.length === filteredOrders.length &&
    filteredOrders.length > 0;
  const isIndeterminate =
    selectedOrders.length > 0 && selectedOrders.length < filteredOrders.length;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedOrders(filteredOrders.map((o) => o.id));
    } else {
      setSelectedOrders([]);
    }
  };

  return (
    <div className="rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="">
              <TableHead className="w-12">
                <Checkbox
                  checked={isAllSelected}
                  onCheckedChange={handleSelectAll}
                  aria-label="Select all orders"
                  className={cn(
                    isIndeterminate && "data-[state=checked]:bg-primary"
                  )}
                />
              </TableHead>
              <TableHead>Order ID</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Project</TableHead>
              <TableHead className="hidden md:table-cell">Address</TableHead>
              <TableHead className="hidden sm:table-cell">Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center py-8 text-muted-foreground"
                >
                  No orders found
                </TableCell>
              </TableRow>
            ) : (
              filteredOrders.map((order, idx) => (
                <OrderRow
                  key={order.id + idx}
                  order={order}
                  selected={selectedOrders.includes(order.id)}
                  setSelectedOrders={setSelectedOrders}
                  selectedOrders={selectedOrders}
                  delay={idx * 50}
                />
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
