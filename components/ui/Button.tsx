import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline";
};

const variantStyles: Record<string, string> = {
  primary: "bg-yellow-500 border-2 border-neutral-900",
  secondary: "border-2 border-neutral-900",
  outline: "border border-neutral-900",
};

export default function Button({ children, className, variant = "primary", disabled, ...props }: ButtonProps) {
  return (
    <button disabled={disabled} className={cn("inline-flex items-center justify-center gap-100 rounded-full px-300 py-100 text-preset-4-medium text-neutral-900 transition-shadow cursor-pointer", "hover:shadow-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400", "disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed disabled:pointer-events-none", variantStyles[variant], className)} {...props}>
      {children}
    </button>
  );
}
