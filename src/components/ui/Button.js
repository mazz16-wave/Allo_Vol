import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

export function Button({ children, onClick, className, variant = "primary", disabled, type = "button" }) {
  const variants = {
    primary: "bg-gradient-to-r from-summer-500 to-summer-600 text-white shadow-lg hover:shadow-xl hover:from-summer-400 hover:to-summer-500",
    secondary: "bg-summer-200 text-summer-900 hover:bg-summer-300 dark:bg-summer-800 dark:text-summer-100 dark:hover:bg-summer-700",
    outline: "border-2 border-summer-500 text-summer-700 hover:bg-summer-50 dark:text-summer-300 dark:hover:bg-summer-900/50",
    ghost: "text-summer-700 hover:bg-summer-100 dark:text-summer-300 dark:hover:bg-summer-800/50",
  };

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-summer-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
    >
      {children}
    </motion.button>
  );
}
