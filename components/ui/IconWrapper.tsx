export default function IconWrapper({ children }: { children: React.ReactNode }){
    return (
        <div className="flex justify-center items-center rounded-full bg-yellow-500 w-10 h-10 border border-b-2 border-r-2 border-neutral-900">
            {children}
        </div>
    )
}