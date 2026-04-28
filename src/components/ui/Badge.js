import { cn } from "@/utils/cn";

const severityColors = {
  critical: "bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/50",
  high: "bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/50",
  medium: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/50",
  low: "bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/50",
  default: "bg-summer-200/50 text-summer-900 border-summer-400 dark:bg-summer-800/50 dark:text-summer-100",
};

export function Badge({ children, severity = "default", className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        severityColors[severity] || severityColors.default,
        className
      )}
    >
      {children}
    </span>
  );
}
