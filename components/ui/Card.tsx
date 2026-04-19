import { cn } from "@/lib/cn";

type CardProps = {
    children?: React.ReactNode;
    className?: string;
    noPadding?: boolean;
}

export default function Card({ children, className, noPadding = false }: CardProps) {
    return (
        <div className={cn("rounded-16 border-2 border-neutral-900 shadow-primary", !noPadding && "p-200", className)}>
            {children}
        </div>
    )
}