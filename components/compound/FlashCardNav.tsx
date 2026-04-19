import Button from "../ui/Button";
import CheckBox from "../ui/CheckBox";

export default function FlashCardNav() {
  return (
    <div className="flex items-start justify-between ">
      <div className="flex flex-col sm:flex-row sm:items-center space-y-100 sm:space-y-0 sm:space-x-100">
        <Button variant="secondary">All Categories</Button>
        <div className="flex items-center gap-100">
          <CheckBox id="hide-masterd" />
          <label htmlFor="hide-masterd">Hide Masterd</label>
        </div>
      </div>
      <Button variant="secondary">Shuffle</Button>
    </div>
  );
}
