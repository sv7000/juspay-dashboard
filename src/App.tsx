import { useState } from "react";
import DashboardOverview from "./components/layout/DashboardOverview";
import OrderListPage from "./components/orders/OrderListPage";
import PlaceholderPage from "./components/placeholder/PlaceholderPage";
import DashboardLayout from "./components/dashboard/DashboardLayout";


const App = () => {
  const [currentPage, setCurrentPage] = useState("overview");

  const renderPageContent = () => {
    switch (currentPage) {
      case "overview":
        return <DashboardOverview />;
      case "orders":
        return <OrderListPage />;
      case "ecommerce":
        return (
          <PlaceholderPage
            title="eCommerce Dashboard"
            description="Advanced eCommerce analytics and management tools"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "projects":
        return (
          <PlaceholderPage
            title="Projects"
            description="Manage and track all your projects in one place"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "courses":
        return (
          <PlaceholderPage
            title="Online Courses"
            description="Educational content and learning management system"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "account":
        return (
          <PlaceholderPage
            title="Account Settings"
            description="Manage your account preferences and security settings"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "corporate":
        return (
          <PlaceholderPage
            title="Corporate"
            description="Enterprise-level tools and corporate management features"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "blog":
        return (
          <PlaceholderPage
            title="Blog"
            description="Content management and publishing platform"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "social":
        return (
          <PlaceholderPage
            title="Social Media"
            description="Social media management and analytics dashboard"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "user-overview":
        return (
          <PlaceholderPage
            title="User Profile Overview"
            description="Personal profile and activity overview"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "user-projects":
        return (
          <PlaceholderPage
            title="User Projects"
            description="Personal project portfolio and management"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "campaigns":
        return (
          <PlaceholderPage
            title="Campaigns"
            description="Marketing campaign management and analytics"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "documents":
        return (
          <PlaceholderPage
            title="Documents"
            description="Document storage and collaboration platform"
            onBack={() => setCurrentPage("overview")}
          />
        );
      case "followers":
        return (
          <PlaceholderPage
            title="Followers"
            description="Follower management and engagement analytics"
            onBack={() => setCurrentPage("overview")}
          />
        );
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <DashboardLayout onNavigate={setCurrentPage} currentPage={currentPage}>
      {renderPageContent()}
    </DashboardLayout>
  );
};

export default App;
