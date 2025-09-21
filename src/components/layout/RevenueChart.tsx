import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function RevenueChart() {
  return (
    <Card
      className={cn(
        "hover:shadow-lg transition-all duration-300 animate-in fade-in-50 slide-in-from-bottom-4 bg-white dark:bg-[#272727] border-none shadow-none"
      )}
    >
      <CardHeader className="flex items-center">
        <CardTitle className="text-lg font-semibold">Revenue</CardTitle>
        <div className="flex flex-wrap gap-4 text-sm pl-2">
          |
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#A8C5DA]"></span>
            Current Week: <strong>$58,211</strong>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#A8C5DA]"></span>
            Previous Week: <strong>$68,768</strong>
          </span>
        </div>
      </CardHeader>
      <CardContent>
        {/* Light theme image */}
        <img
          src="/assets/Frame.svg"
          alt="Revenue Chart"
          className="w-full h-auto max-h-64 object-cover dark:hidden"
        />

        {/* Dark theme image */}
        <img
          src="/assets/DarkFrame.svg"
          alt="Revenue Chart"
          className="w-full h-auto max-h-64 object-cover hidden dark:block"
        />
      </CardContent>
    </Card>
  );
}
