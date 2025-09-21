import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const locations = [
  { city: "New York", value: 72000, percentage: 80 },
  { city: "San Francisco", value: 39000, percentage: 35 },
  { city: "Sydney", value: 25000, percentage: 40 },
  { city: "Singapore", value: 61000, percentage: 60 },
];

export default function RevenueByLocation() {
//   const total = locations.reduce((sum, loc) => sum + loc.value, 0);

  return (
    <Card
      className={cn(
        "hover:shadow-lg transition-all duration-300 animate-in fade-in-50 slide-in-from-right-4 bg-white dark:bg-[#272727] border-none shadow-none"
      )}
    >
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Revenue by Location
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          {/* Light theme world map */}
          <img
            src="/assets/worldmap.svg"
            alt="World Map"
            className="w-full h-auto max-h-64 object-cover dark:hidden"
          />

          {/* Dark theme world map */}
          <img
            src="/assets/DarkWorldMap.svg"
            alt="World Map"
            className="w-full h-auto max-h-64 object-cover hidden dark:block"
          />
        </div>

        <div className="space-y-3">
          {locations.map((loc, idx) => {
            return (
              <div key={loc.city}>
                <div
                  className={cn(
                    "flex items-center justify-between p-2 rounded hover:bg-muted/50 transition-colors"
                  )}
                  style={{ animationDelay: `${600 + idx * 100}ms` }}
                >
                  <span className="text-sm text-muted-foreground">
                    {loc.city}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">
                      {loc.value.toLocaleString()}
                    </span>
                    
                  </div>
                </div>

                {/* Thin progress bar */}
                <div className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded">
                  <div
                    className="h-1 rounded bg-blue-500 transition-all duration-500"
                    style={{ width: `${loc.percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
