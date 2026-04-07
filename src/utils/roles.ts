import { RoleOption } from "@/types/interview";

export const ROLE_OPTIONS: RoleOption[] = [
  {
    id: "frontend-developer",
    label: "Frontend Developer",
    description: "Build user interfaces and client-side experiences.",
  },
  {
    id: "backend-developer",
    label: "Backend Developer",
    description: "Design APIs, business logic, and server architecture.",
  },
  {
    id: "product-manager",
    label: "Product Manager",
    description: "Drive product strategy, priorities, and collaboration.",
  },
  {
    id: "data-analyst",
    label: "Data Analyst",
    description: "Extract insights from data and support decisions.",
  },
  {
    id: "ux-designer",
    label: "UX Designer",
    description: "Design intuitive, user-centered digital experiences.",
  },
  {
    id: "customer-support",
    label: "Customer Support",
    description: "Help users solve issues with clarity and empathy.",
  },
  {
    id: "marketing-associate",
    label: "Marketing Associate",
    description: "Plan and execute campaigns to grow awareness.",
  },
  {
    id: "general-graduate-role",
    label: "General Graduate Role",
    description: "Broad interview prep for entry-level opportunities.",
  },
];

export const MAX_QUESTIONS_PER_SESSION = 5;
