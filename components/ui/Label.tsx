import { cn } from "@/lib/cn";
import { forwardRef } from "react";

type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

const Label = forwardRef<HTMLLabelElement, LabelProps>(({ children, className, ...props }, ref) => {
  return (
    <label ref={ref} className={cn("text-preset-4-medium block", className)} {...props}>
      {children}
    </label>
  );
});

Label.displayName = "Label";
export default Label;
