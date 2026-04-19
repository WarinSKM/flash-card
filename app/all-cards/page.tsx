import CardDetail from "@/components/compound/CardDetail";
import CardForm from "./_components/CardForm";
import FlashCardNav from "@/components/compound/FlashCardNav";

const TEMP_CARDS = [
  {
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language",
    category: "Web Development",
    progress: 0,
  },
  {
    question: "What is the difference between == and === in JavaScript?",
    answer: "== compares values with type coercion, === compares both value and type without coercion",
    category: "JavaScript",
    progress: 1,
  },
  {
    question: "What is a closure in JavaScript?",
    answer: "A closure is a function that retains access to its outer scope variables even after the outer function has returned",
    category: "JavaScript",
    progress: 3,
  },
  {
    question: "What does CSS stand for?",
    answer: "Cascading Style Sheets",
    category: "Web Development",
    progress: 4,
  },
  {
    question: "What is the virtual DOM?",
    answer: "A lightweight in-memory representation of the real DOM that React uses to optimize rendering",
    category: "React",
    progress: 5,
  },
  {
    question: "What is the purpose of useEffect?",
    answer: "useEffect lets you perform side effects in function components, such as data fetching or subscriptions",
    category: "React",
    progress: 3,
  },
  {
    question: "What is a REST API?",
    answer: "A web service interface that uses HTTP methods to access and manipulate resources following REST architectural constraints",
    category: "Backend",
    progress: 4,
  },
  {
    question: "What is TypeScript?",
    answer: "A typed superset of JavaScript that compiles to plain JavaScript, adding static type checking",
    category: "TypeScript",
    progress: 1,
  },
];

export default function AllCardsPage() {
  return (
    <div className="space-y-300">
      <CardForm />
      <FlashCardNav />
      <div className="grid grid-cols-1 gap-250">
        {TEMP_CARDS.map((card) => (
          <CardDetail key={card.question} {...card} />
        ))}
      </div>
    </div>
  );
}
