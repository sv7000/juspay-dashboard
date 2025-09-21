import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, ArrowUpDown, Search } from "lucide-react";

interface OrdersToolbarProps {
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
}

export default function OrdersToolbar({
  statusFilter,
  setStatusFilter,
  searchQuery,
  setSearchQuery,
}: OrdersToolbarProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-2 flex-wrap">
        <Button size="sm" className="h-8 hover:scale-105 transition-transform">
          <Plus className="h-4 w-4 mr-1" /> Add
        </Button>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-8 px-3 text-sm border border-input bg-background rounded-md hover:scale-105 transition-transform"
        >
          <option value="all">All Status</option>
          <option value="In Progress">In Progress</option>
          <option value="Complete">Complete</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
        <Button
          variant="outline"
          size="sm"
          className="h-8 bg-transparent hover:scale-105 transition-transform"
        >
          <ArrowUpDown className="h-4 w-4 mr-1" /> Sort
        </Button>
      </div>

      <div className="relative w-full sm:w-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search orders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-64 pl-9 h-8 transition-all duration-200 focus:ring-2"
        />
      </div>
    </div>
  );
}
