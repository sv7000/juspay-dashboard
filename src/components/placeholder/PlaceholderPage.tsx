
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Construction } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
  onBack: () => void;
}

export default function PlaceholderPage({
  title,
  description,
  onBack,
}: PlaceholderPageProps) {
  const cards = [
    {
      key: "comingSoon",
      header: (
        <div className="flex items-center gap-2">
          <Construction className="w-5 h-5 text-orange-500" />
          <CardTitle className="text-lg">Coming Soon</CardTitle>
        </div>
      ),
      description: "This page is currently under development",
      content: (
        <p className="text-sm text-muted-foreground">
          We're working hard to bring you amazing features for{" "}
          {title.toLowerCase()}. Stay tuned for updates!
        </p>
      ),
    },
    {
      key: "featuresPreview",
      header: <CardTitle className="text-lg">Features Preview</CardTitle>,
      description: `What to expect in ${title}`,
      content: (
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Advanced analytics and reporting</li>
          <li>• Real-time data synchronization</li>
          <li>• Customizable dashboards</li>
          <li>• Team collaboration tools</li>
        </ul>
      ),
    },
    {
      key: "notify",
      header: <CardTitle className="text-lg">Get Notified</CardTitle>,
      description: "Be the first to know when it's ready",
      content: (
        <>
          <p className="text-sm text-muted-foreground mb-4">
            Subscribe to updates and we'll notify you when {title.toLowerCase()}{" "}
            is available.
          </p>
          <Button className="w-full hover:scale-105 transition-transform">
            Notify Me
          </Button>
        </>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6 animate-in fade-in-50 duration-500">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="hover:scale-105 transition-transform"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Card
            key={c.key}
            className="hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <CardHeader>
              {c.header}
              <CardDescription>{c.description}</CardDescription>
            </CardHeader>
            <CardContent>{c.content}</CardContent>
          </Card>
        ))}
      </div>

      {/* Bottom Banner */}
      <div className="mt-8">
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <Construction className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-900 dark:text-blue-100">
                  Development in Progress
                </h3>
                <p className="text-blue-700 dark:text-blue-300 text-sm">
                  Our team is actively working on this feature. Expected
                  completion: Q2 2024
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
