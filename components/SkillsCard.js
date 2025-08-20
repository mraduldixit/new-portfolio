import React from "react";
import Badge from "./Badge";

const SkillsCard = () => {
  const TECH_STACK = [
    "JavaScript",
    "React.JS",
    "Next.js",
    "Context API",
    "Redux",
    "SSR",
    "Payment Gateway",
    "CSS3",
    "HTML5",
    "React Testing Library (RTL)",
    "Jest",
    "Component Architecture",
    "Tailwind CSS",
    "REST API",
    "GraphQL",
    "Local Storage",
    "Session Storage",
    "Lazy Loading",
    "Core Web Vital",
    "Object-Oriented Programming (OOP)",
    "Vite",
    "Babel",
    "Git & GitHub",
    "CI/CD",
    "DSA",
    "Debugging",
    "Postman",
    "Java (Basic)",
    "Node.JS (Basic)",
    "Express.js (Basic)",
    "MongoDB (Basic)",
  ];

  return (
    <div className="text-sm flex flex-wrap gap-3 py-2">
      {TECH_STACK.map((index, key) => (
        <Badge key={key} title={index} />
      ))}
    </div>
  );
};

export default SkillsCard;
