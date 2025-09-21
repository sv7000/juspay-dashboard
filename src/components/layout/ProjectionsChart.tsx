import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function ProjectionsChart() {
  return (
    <Card
      className={cn(
        "hover:shadow-lg transition-all duration-300 animate-in fade-in-50 slide-in-from-left-4 bg-[#F7F9FB] dark:bg-[#272727] border-none shadow-none"
      )}
    >
      <CardHeader>
        <CardTitle className="text-sm leading-[20px] font-semibold">
          Projections vs Actuals
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Light theme image */}
        <img
          src="/assets/Chart.svg"
          alt="Chart"
          className="w-full h-auto max-h-64 object-cover dark:hidden"
        />

        {/* Dark theme image */}
        <img
          src="/assets/DarkChart.svg"
          alt="Chart"
          className="w-full h-auto max-h-64 object-cover hidden dark:block"
        />
      </CardContent>
    </Card>
  );
}
