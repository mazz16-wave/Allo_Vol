import { cn } from "@/utils/cn";

export function Card({ className, children }) {
  return (
    <div className={cn("glass-card rounded-2xl p-6", className)}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children }) {
  return (
    <div className={cn("flex flex-col space-y-1.5 pb-4 border-b border-white/20 dark:border-white/10 mb-4", className)}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children }) {
  return (
    <h3 className={cn("text-xl font-semibold leading-none tracking-tight", className)}>
      {children}
    </h3>
  );
}

export function CardContent({ className, children }) {
  return (
    <div className={cn("pt-0", className)}>
      {children}
    </div>
  );
}
