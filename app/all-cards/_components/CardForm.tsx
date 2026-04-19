import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Label from "@/components/ui/Label";
import TextArea from "@/components/ui/TextArea";

export default function CardForm() {
  return (
    <Card>
      <form>
        <div className="space-y-200">
          <div className="space-y-100">
            <Label htmlFor="question">Question</Label>
            <Input id="question" placeholder="e.g., What is the capital of france?" />
          </div>
          <div className="space-y-100">
            <Label htmlFor="answer">Answer</Label>
            <TextArea id="answer" placeholder="e.g., Paris" rows={4} />
          </div>
          <div className="space-y-100">
            <Label htmlFor="category">Category</Label>
            <Input id="category" placeholder="e.g., Geography" />
          </div>
          <Button type="submit">Create Card</Button>
        </div>
      </form>
    </Card>
  );
}
