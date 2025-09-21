
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const topProducts = [
  {
    name: "ASOS Ridley High Waist",
    price: "$79.49",
    quantity: 82,
    amount: "$6,518.18",
  },
  {
    name: "Marco Lightweight Shirt",
    price: "$128.50",
    quantity: 37,
    amount: "$4,754.50",
  },
  {
    name: "Half Sleeve Shirt",
    price: "$39.99",
    quantity: 64,
    amount: "$2,559.36",
  },
  {
    name: "Lightweight Jacket",
    price: "$20.00",
    quantity: 184,
    amount: "$3,680.00",
  },
  { name: "Marco Shoes", price: "$79.49", quantity: 64, amount: "$1,965.81" },
];

export default function TopProducts() {
  return (
    <Card
      className={cn(
        "hover:shadow-lg transition-all duration-300 animate-in fade-in-50 slide-in-from-left-4 dark:bg-[#282828] shadow-none border-none"
      )}
    >
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Top Selling Products
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-4 text-xs font-medium text-muted-foreground border-b pb-2">
          <span>Name</span>
          <span>Price</span>
          <span className="hidden sm:block">Quantity</span>
          <span>Amount</span>
        </div>
        {topProducts.map((p, idx) => (
          <div
            key={p.name}
            className={cn(
              "grid grid-cols-4 gap-4 text-sm p-2 rounded hover:bg-muted/50"
            )}
            style={{ animationDelay: `${900 + idx * 100}ms` }}
          >
            <span className="truncate">{p.name}</span>
            <span className="text-muted-foreground">{p.price}</span>
            <span className="hidden sm:block text-muted-foreground">
              {p.quantity}
            </span>
            <span className="font-medium">{p.amount}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
