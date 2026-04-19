import Image from "next/image";
import Tabs, { Tab } from "../ui/Tabs";

const STUDY_MODE = "Study Mode";
const ALL_CARDS = "All Cards";

const tabs: Tab[] = [
  { label: STUDY_MODE, href: "/" },
  { label: ALL_CARDS, href: "/all-cards" },
];
export default function NavBar() {

  return (
    <div className="flex justify-between items-center">
      <Image src="/images/logo-small.svg" alt="logo" width={40} height={40} />
      <Tabs tabs={tabs} />
    </div>
  );
}
