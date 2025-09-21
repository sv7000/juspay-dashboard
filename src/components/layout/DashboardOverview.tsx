import StatsCards from "./StatsCards";
import ProjectionsChart from "./ProjectionsChart";
import RevenueByLocation from "./RevenueByLocation";
import RevenueChart from "./RevenueChart";
import TopProducts from "./TopProducts";
import TotalSales from "./TotalSales";

export default function DashboardOverview() {
  return (
    <div className="p-4 md:p-6 space-y-6 animate-in fade-in-50 duration-500 dark:bg-[#1c1c1c]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-foreground">eCommerce</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <StatsCards />
        <ProjectionsChart />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="lg:col-span-3">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <RevenueByLocation />
        </div>
      </div>


      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="lg:col-span-3">
          <TopProducts />
        </div>
        <div className="lg:col-span-1">
          <TotalSales />
        </div>
      </div>
    </div>
  );
}
