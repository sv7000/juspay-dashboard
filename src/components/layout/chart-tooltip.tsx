
interface CustomTooltipPayload<T = unknown> {
  name: string;
  value: number;
  percentage?: number;
  payload: T;
}

interface CustomTooltipProps<T = unknown> {
  active?: boolean;
  label?: string;
  payload?: CustomTooltipPayload<T>[];
}

export const CustomBarTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-medium">{`${label}: ${data.value}M`}</p>
      </div>
    );
  }
  return null;
};

export const CustomPieTooltip = ({ active, payload }: CustomTooltipProps<{ name: string; value: number; percentage: number }>) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-medium">{data.name}</p>
        <p className="text-sm text-muted-foreground">
          ${data.value} ({data.percentage}%)
        </p>
      </div>
    );
  }
  return null;
};
