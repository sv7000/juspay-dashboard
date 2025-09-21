import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StatsCards() {
  const cards = [
    {
      title: "Customers",
      value: "3,781",
      change: "+11.01%",
      color: "bg-[#E3F5FF] dark:bg-[#E3F5FF]",
      positive: true,
      darkText: false,
    },
    {
      title: "Orders",
      value: "1,219",
      change: "-0.03%",
      color: "bg-[#F7F9FB] dark:bg-[#272727]",
      positive: false,
      darkText: true, 
    },
    {
      title: "Revenue",
      value: "$695",
      change: "+15.03%",
      color: "bg-[#F7F9FB] dark:bg-[#272727]",
      positive: true,
      darkText: true,
    },
    {
      title: "Growth",
      value: "30.1%",
      change: "+6.08%",
      color: "bg-[#E5ECF6] dark:bg-[#E5ECF6]",
      positive: true,
      darkText: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6">
      {cards.map((c, idx) => (
        <Card
          key={c.title}
          className={cn(
            "hover:shadow-lg transition-all hover:scale-105 animate-in fade-in-50 slide-in-from-bottom-4 duration-500 border-none shadow-none",
            c.color
          )}
          style={{ animationDelay: `${idx * 100}ms` }}
        >
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle
              className={cn(
                "text-sm font-semibold leading-[20px]",
                c.darkText ? "text-[#1C1C1C] dark:text-white" : "text-[#1C1C1C]"
              )}
            >
              {c.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-2">
              <span
                className={cn(
                  "text-2xl leading-[36px] font-semibold",
                  c.darkText
                    ? "text-[#1C1C1C] dark:text-white"
                    : "text-[#1C1C1C]"
                )}
              >
                {c.value}
              </span>
              <div
                className={cn(
                  "flex items-center text-xs",
                  c.darkText
                    ? "text-[#1C1C1C] dark:text-white"
                    : "text-[#1C1C1C]"
                )}
              >
                <p className="text-xs leading-[18px] font-normal">{c.change}</p>
                {c.positive ? (
                  <TrendingUp className="h-4 w-4 m-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 m-1" />
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
