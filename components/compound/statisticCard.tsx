import Card from "../ui/Card";

export default function StatisticCard({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return (
    <Card noPadding className="grid grid-cols-[2fr_1fr] rounded-12">
      <div className="flex flex-col justify-center p-200">
        <p className="text-preset-4-medium mb-400">{title}</p>
        <p className="text-preset-1-mobile">{value}</p>
      </div>
      <div className="flex items-center justify-center border-l border-neutral-900 p-200 bg-blue-400 rounded-r-16">{icon}</div>
    </Card>
  );
}
