import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const salesData = [
  { name: "Direct", value: 300.56, color: "#C6C7F8", percentage: 45 },
  { name: "Affiliate", value: 135.18, color: "#BAEDBD", percentage: 20 },
  { name: "Sponsored", value: 154.02, color: "#95A4FC", percentage: 23 },
  { name: "E-mail", value: 48.96, color: "#B1E3FF", percentage: 12 },
];

export default function TotalSales() {
  return (
    <Card
      className={cn(
        "hover:shadow-lg transition-all duration-300 animate-in fade-in-50 slide-in-from-right-4 bg-white dark:bg-[#272727] border-none shadow-none"
      )}
    >
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Total Sales</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-center mb-6">
          <div className="relative w-32 h-32">
            {/* Light theme image */}
            <img
              src="/assets/Statcircle.svg"
              alt="PieChart"
              className="w-full h-auto max-h-64 object-cover dark:hidden"
            />

            {/* Dark theme image */}
            <img
              src="/assets/DarkCircle.svg"
              alt="PieChart"
              className="w-full h-auto max-h-64 object-cover hidden dark:block"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-lg font-bold">38.6%</div>
            </div>
          </div>
        </div>

        {salesData.map((s, idx) => (
          <div
            key={`${s.name}+${idx}`}
            className="flex justify-between p-2 rounded hover:bg-muted/50 transition"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-[6px] h-[6px] rounded-full"
                style={{ background: s.color }}
              />
              <span className="text-sm text-black dark:text-white">{s.name}</span>
            </div>
            <span className="text-sm font-medium">${s.value}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
