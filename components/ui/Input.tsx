import { cn } from "@/lib/cn";
import { forwardRef } from "react";


type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {error?: boolean};

const Input = forwardRef<HTMLInputElement, InputProps>(({ className, error = false, ...props }, ref) => {
  return <input ref={ref} className={cn(
    "w-full rounded-md border border-neutral-900 p-200 text-preset-4", 
    "hover:shadow-primary",
    "focus-visible:outline-none focus:shadow-focus focus:border-blue-600",
    error && "shadow-error border-pink-700",
    className
  )} {...props} />;
});

Input.displayName = "Input";

export default Input;
