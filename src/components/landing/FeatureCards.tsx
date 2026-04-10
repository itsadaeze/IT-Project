import { Card } from "@/components/ui/Card";

const features = [
  {
    title: "Role-specific Questions",
    description: "Generate realistic interview prompts aligned with your selected role.",
  },
  {
    title: "Structured Evaluation",
    description: "Get clear scores for clarity, structure, relevance, and confidence.",
  },
  {
    title: "Improve My Answer",
    description: "Rewrite your answer into a stronger interview-ready version with learning tips.",
  },
];

export function FeatureCards() {
  return (
    <section className="mx-auto grid max-w-6xl gap-5 px-6 pb-16 md:grid-cols-3">
      {features.map((feature) => (
        <Card key={feature.title} className="transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900">{feature.title}</h3>
          <p className="mt-2 leading-relaxed text-slate-600">{feature.description}</p>
        </Card>
      ))}
    </section>
  );
}
