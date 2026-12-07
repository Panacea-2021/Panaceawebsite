export type GeneralFaq = {
  q: string;
  a: string;
};

/**
 * FAQs shown on /faq and used by the Panacea AI Assistant knowledge base.
 */
export const generalFaqs: GeneralFaq[] = [
  {
    q: "What is your typical software development process?",
    a: "We follow an agile methodology starting from requirement gathering, moving into strategy and design, followed by development, rigorous QA testing, deployment, and ongoing maintenance.",
  },
  {
    q: "What industries do you specialize in?",
    a: "We have proven expertise across 20+ industries including Healthcare, Finance, Education, Real Estate, E-commerce, and Logistics.",
  },
  {
    q: "Do you offer post-launch support and maintenance?",
    a: "Yes, we provide comprehensive SLA-based support and maintenance packages to ensure your application remains secure, up-to-date, and performs optimally.",
  },
  {
    q: "How long does it take to develop a custom application?",
    a: "The timeline varies significantly depending on the project's complexity and scope. A standard mobile or web app can take anywhere from 3 to 6 months, while complex enterprise systems may take longer. We provide a tailored timeline after the discovery phase.",
  },
  {
    q: "What technology stack do you use?",
    a: "We use modern, scalable technologies. For frontend: React, Next.js, Vue. For backend: Node.js, Python, Java. For mobile: Swift, Kotlin, React Native, and Flutter. We also specialize in AWS/Azure cloud infrastructure.",
  },
];
