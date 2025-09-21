import { useState } from "react";
import {
  FolderOpen,
  User,
  FileText,
  ChevronDown,
  ChevronRight,
  ShoppingBag,
  BookOpen,
  IdCard,
  ChartPie,
  Users,
  MessagesSquare
} from "lucide-react";
import { cn } from "@/lib/utils";


const Sidebar = ({
  onNavigate,
  currentPage,
}: {
  onNavigate: (page: string) => void;
  currentPage: string;
}) => {
  const [userProfileExpanded, setUserProfileExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState("favorites");

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1c1c1c] ">
      {/* Logo Section */}
      <div className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-900 dark:bg-white rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white dark:text-gray-900" />
          </div>
          <span className="font-semibold text-gray-900 dark:text-white text-lg ">
            ByeWind
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Favorites/Recently Tabs */}
        <div className="px-4 pt-6 pb-4">
          <div className="flex gap-10">
            <button
              onClick={() => setActiveTab("favorites")}
              className={cn(
                "text-sm font-normal transition-all duration-200 hover:scale-105",
                activeTab === "favorites"
                  ? "text-gray-900 dark:text-white"
                  : "text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
              )}
            >
              Favorites
            </button>
            <button
              onClick={() => setActiveTab("recently")}
              className={cn(
                "text-sm font-normal transition-all duration-200 hover:scale-105 text-[#1c1c1c] opacity-40",
                activeTab === "recently"
                  ? "text-gray-900 dark:text-white"
                  : "text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
              )}
            >
              Recently
            </button>
          </div>
        </div>

        {/* Favorites Content */}
        {activeTab === "favorites" && (
          <div className="px-4 pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3 py-1 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg px-2 transition-all duration-200 hover:scale-[1.02]">
                <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full"></div>
                <button
                  onClick={() => onNavigate("overview")}
                  className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-normal"
                >
                  Overview
                </button>
              </div>
              <div className="flex items-center gap-3 py-1 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg px-2 transition-all duration-200 hover:scale-[1.02]">
                <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full"></div>
                <button
                  onClick={() => onNavigate("orders")}
                  className="text-sm font-normal text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  Projects
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dashboards Section */}
        <div className="px-4 pb-6">
          <h3 className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
            Dashboards
          </h3>
          <div className="space-y-1">
            <div
              className={`flex items-center gap-3 py-2 px-3 rounded-lg ${
                currentPage === "overview"
                  ? "bg-gray-100 dark:bg-gray-800"
                  : "hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <div className="w-1 h-4 bg-gray-900 dark:bg-white rounded-full"></div>
              <ChartPie className="w-4 h-4 text-gray-700 dark:text-gray-300" />
              <button
                onClick={() => onNavigate("overview")}
                className="text-sm font-medium text-gray-900 dark:text-white flex-1 text-left"
              >
                Default
              </button>
            </div>
            <div className="flex items-center gap-3 py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-sm group">
              <ChevronRight className="w-3 h-3 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
              <ShoppingBag className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors" />
              <button
                onClick={() => onNavigate("ecommerce")}
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex-1 text-left transition-colors"
              >
                eCommerce
              </button>
            </div>
            <div className="flex items-center gap-3 py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-sm group">
              <ChevronRight className="w-3 h-3 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
              <FolderOpen className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors" />
              <button
                onClick={() => onNavigate("projects")}
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex-1 text-left transition-colors"
              >
                Projects
              </button>
            </div>
            <div className="flex items-center gap-3 py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-sm group">
              <ChevronRight className="w-3 h-3 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
              <BookOpen className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors" />
              <button
                onClick={() => onNavigate("courses")}
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex-1 text-left transition-colors"
              >
                Online Courses
              </button>
            </div>
          </div>
        </div>

        {/* Pages Section */}
        <div className="px-4">
          <h3 className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
            Pages
          </h3>
          <div className="space-y-1">
            <div>
              <div className="flex items-center gap-3 py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-sm group">
                <button
                  onClick={() => setUserProfileExpanded(!userProfileExpanded)}
                  className="flex items-center gap-3 flex-1"
                >
                  {userProfileExpanded ? (
                    <ChevronDown className="w-3 h-3 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-all duration-200" />
                  ) : (
                    <ChevronRight className="w-3 h-3 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-all duration-200" />
                  )}
                  <User className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors" />
                  <span className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-normal">
                    User Profile
                  </span>
                </button>
              </div>
              {userProfileExpanded && (
                <div className="ml-10 mt-1 space-y-1">
                  <button
                    onClick={() => onNavigate("user-overview")}
                    className="block py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200 hover:scale-105 hover:translate-x-1"
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => onNavigate("user-projects")}
                    className="block py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200 hover:scale-105 hover:translate-x-1"
                  >
                    Projects
                  </button>
                  <button
                    onClick={() => onNavigate("campaigns")}
                    className="block py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200 hover:scale-105 hover:translate-x-1"
                  >
                    Campaigns
                  </button>
                  <button
                    onClick={() => onNavigate("documents")}
                    className="block py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200 hover:scale-105 hover:translate-x-1"
                  >
                    Documents
                  </button>
                  <button
                    onClick={() => onNavigate("followers")}
                    className="block py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200 hover:scale-105 hover:translate-x-1"
                  >
                    Followers
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3 py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-sm group">
              <ChevronRight className="w-3 h-3 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
              <IdCard className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors" />
              <button
                onClick={() => onNavigate("account")}
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex-1 text-left transition-colors"
              >
                Account
              </button>
            </div>
            <div className="flex items-center gap-3 py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-sm group">
              <ChevronRight className="w-3 h-3 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
              <Users className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors" />
              <button
                onClick={() => onNavigate("corporate")}
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex-1 text-left transition-colors"
              >
                Corporate
              </button>
            </div>
            <div className="flex items-center gap-3 py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-sm group">
              <ChevronRight className="w-3 h-3 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
              <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors" />
              <button
                onClick={() => onNavigate("blog")}
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex-1 text-left transition-colors"
              >
                Blog
              </button>
            </div>
            <div className="flex items-center gap-3 py-2 px-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-sm group">
              <ChevronRight className="w-3 h-3 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
              <MessagesSquare className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors" />
              <button
                onClick={() => onNavigate("social")}
                className="text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white flex-1 text-left transition-colors"
              >
                Social
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
