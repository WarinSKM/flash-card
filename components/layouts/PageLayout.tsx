export default function PageLayout({ children }: { children: React.ReactNode }) {
  return <div className="max-w-[1280px] w-full mx-auto">{children}</div>;
}
