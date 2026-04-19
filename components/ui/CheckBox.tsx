import { cn } from "@/lib/cn";

type CheckBoxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

export default function CheckBox({ className, ...props }: CheckBoxProps) {
  return (
    <input
      type="checkbox"
      className={cn(
        "h-200 w-200 cursor-pointer appearance-none rounded-4 border-2 border-neutral-900 transition-all",
        "checked:bg-yellow-500",
        "checked:bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%2016%2016%22%20fill%3D%22%232E1401%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M13.207%204.793a1%201%200%200%201%200%201.414l-6%206a1%201%200%200%201-1.414%200l-3-3a1%201%200%201%201%201.414-1.414L6.5%2010.086l5.293-5.293a1%201%200%200%201%201.414%200z%22%2F%3E%3C%2Fsvg%3E')]",
        "checked:bg-center checked:bg-no-repeat checked:bg-size-[20px_20px]",
        "hover:shadow-primary",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-400",
        className,
      )}
      {...props}
    />
  );
}
