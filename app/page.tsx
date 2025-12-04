import Section from "./components/Section";
import Button from "./components/Button";

export default function Home() {
  return (
    <Section>
      <h1 className="text-4xl font-bold text-orange-500 mb-4">Welcome to Outhit</h1>
      <p className="text-gray-700 mb-6">
        This is your skeleton page. Add content here. Every new page can reuse this structure.
        
      </p>
      <Button>Get Started</Button>
    </Section>
  );
}
