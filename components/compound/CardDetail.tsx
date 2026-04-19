import Card from "../ui/Card";
import ProgressBar from "../ui/ProgressBar";
import Tag from "../ui/Tag";

interface CardDetailProps {
  question: string;
  answer: string;
  category: string;
  progress: number;
}

export default function CardDetail({ question, answer, category, progress }: CardDetailProps) {

    const progressPercentage = (progress / 5) * 100;

  return (
    <Card noPadding>
      <div className="border-b border-neutral-900 p-200">
        <p className="text-preset-3">{question}</p>
      </div>
      <div className="p-200 min-h-[125px]">
        <p className="text-preset-5 opacity-60">Answer:</p>
        <p>{answer}</p>
      </div>
      <div className="border-t border-neutral-900 flex">
        <div className="border-r border-neutral-900 px-125 py-150 flex items-center justify-center flex-1">
          <Tag>{category}</Tag>
        </div>
        <div className="border-r border-neutral-900 pl-100 py-150 flex items-center flex-1 space-x-100">
          <ProgressBar value={progressPercentage} />
          <span className="text-preset-6">{progress}/5</span>
        </div>
        <div className="flex items-center justify-center min-w-500">...</div>
      </div>
    </Card>
  );
}
