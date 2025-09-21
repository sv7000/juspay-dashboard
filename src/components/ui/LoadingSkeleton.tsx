import type React from "react";
import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
  children?: React.ReactNode;
}

export function LoadingSkeleton({ className, children }: LoadingSkeletonProps) {
  return (
    <div className={cn("animate-pulse bg-muted rounded-md", className)}>
      {children}
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="space-y-3">
      <LoadingSkeleton className="h-4 w-1/4" />
      <LoadingSkeleton className="h-64 w-full" />
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="space-y-3">
      <LoadingSkeleton className="h-4 w-1/3" />
      {Array.from({ length: 5 }).map((_, i) => (
        <LoadingSkeleton key={i} className="h-12 w-full" />
      ))}
    </div>
  );
}
