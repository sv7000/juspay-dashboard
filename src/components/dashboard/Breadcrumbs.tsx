
interface BreadcrumbsProps {
  currentPage: string;
}

const mapPageToLabel: Record<string, string> = {
  overview: "eCommerce",
  orders: "Order List",
  ecommerce: "eCommerce Dashboard",
  projects: "Projects",
  courses: "Online Courses",
  account: "Account Settings",
  corporate: "Corporate",
  blog: "Blog",
  social: "Social Media",
  "user-overview": "User Profile - Overview",
  "user-projects": "User Profile - Projects",
  campaigns: "Campaigns",
  documents: "Documents",
  followers: "Followers",
};

export default function Breadcrumbs({ currentPage }: BreadcrumbsProps) {
  return (
    <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
      <span>Dashboards</span>
      <span>/</span>
      <span className="text-foreground">
        {mapPageToLabel[currentPage] || "Dashboard"}
      </span>
    </div>
  );
}
