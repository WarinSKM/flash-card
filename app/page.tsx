import Card from "@/components/ui/Card";
import StatisticCard from "@/components/compound/statisticCard";
import StudyCard from "@/components/compound/StudyCard";

export default function Home() {
  return (
    <div className="gap-300 grid gird-cols-1 md:grid-cols-[2fr_1fr]">
      <StudyCard />
      <Card className="flex flex-col justify-center space-y-200 ">
        <p className="text-preset-2">Study Statistics</p>
        <div className="grid grid-cols-1 gap-200 sm:grid-cols-2 sm:gap-250 md:grid-cols-1">
          <StatisticCard title="Total Cards" value="40" icon={<div className="w-200 h-200 bg-red-500"></div>} />
          <StatisticCard title="Total Cards" value="40" icon={<div className="w-200 h-200 bg-red-500"></div>} />
          <StatisticCard title="Total Cards" value="40" icon={<div className="w-200 h-200 bg-red-500"></div>} />
          <StatisticCard title="Total Cards" value="40" icon={<div className="w-200 h-200 bg-red-500"></div>} />
        </div>
      </Card>
    </div>
  );
}
