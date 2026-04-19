import Card from "./Card";

export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <Card className="bg-neutral-0 px-150 py-75 w-fit">
      <p className="text-preset-6 text-neutral-900">{children}</p>
    </Card>
  );
}
