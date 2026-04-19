import { cn } from "@/lib/cn";
import { forwardRef } from "react";

type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean };

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(({ children, className, error = false, ...props }, ref) => {
  return (
    <textarea ref={ref} className={cn("w-full rounded-md border-2 border-neutral-900 p-2 text-preset-4", "hover:shadow-primary", "focus-visible:outline-none focus:shadow-focus focus:border-blue-600", error && "shadow-error border-pink-700", className)} {...props}>
      {children}
    </textarea>
  );
});

TextArea.displayName = "TextArea";
export default TextArea;
