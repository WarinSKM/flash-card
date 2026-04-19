import Button from "../ui/Button";
import Card from "../ui/Card";
import CheckBox from "../ui/CheckBox";
import Tag from "../ui/Tag";
import ProgressBar from "../ui/ProgressBar";
import FlashCardNav from "./FlashCardNav";

export default function StudyCard() {
  return (
    <Card noPadding>
      <div className="border-b border-bs-neutral-900 p-200 space-y-100">
        <FlashCardNav />
      </div>
      <div className="flex flex-col items-center justify-center p-200 space-y-250">
        <Card className="bg-pink-400 w-full flex flex-col items-center justify-between min-h-[360px]">
          <Tag>Web Development</Tag>
          <div className="text-center space-y-200">
            <p className="text-preset-1-mobile sm:text-preset-1-tablet">What does HTML stand for?</p>
            <p className="text-preset-4-medium">Click to reveal answer</p>
          </div>
          <div className="flex items-center justify-center space-x-100">
            <ProgressBar value={0} />
            <span className="text-preset-6">0/5</span>
          </div>
        </Card>
        <div className="space-y-125 sm:space-y-0 sm:flex sm:items-center sm:space-x-250 w-full sm:justify-center">
          <Button className="w-full sm:max-w-[200px]">I Know This</Button>
          <Button variant="secondary" className="w-full sm:max-w-[200px]">
            Reset Progress
          </Button>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-neutral-900 p-200">
        <Button variant="secondary" className="rounded-full">
          {"<"}
          <p className="hidden sm:inline">Previous</p>
        </Button>
        <span className="text-preset-5">Card 1 of 40</span>
        <Button variant="secondary" className="rounded-full">
          <p className="hidden sm:inline">Next</p>
          {">"}
        </Button>
      </div>
    </Card>
  );
}
