import docker from "../Logos/docker.png";
import linux from "../Logos/linux.png";
import next from "../Logos/next.png";
import react from "../Logos/react.png";
import vuejs from "../Logos/vue-js.png";
import motion from "../Logos/motion.svg";
import python from "../Logos/python.png";
import tailwindcss from "../Logos/Tailwind.png";
import redis from "../Logos/redis.png";
import nodejs from "../Logos/node-js.svg";
import git from "../Logos/Git.png";
import mongodb from "../Logos/mongodb.png";
import jadeGlobal from "../Logos/jade-global.jpg";
import kanverse from "../Logos/kanverse.jpg";
import skilzen from "../Logos/skilzen.jpg";
import qdsPro from "../Logos/qds-pro.jpg";

export const profile = {
  name: "Rutwek Hirwe",
  role: "Consultant at Jade Global",
  location: "Pune, India",
  github: "https://github.com/rutug",
  linkedin: "https://www.linkedin.com/in/rutwek-hirwe-67a3b9192/",
  email: "rutwekrh@gmail.com",
  whatsapp: "917758827826", // Country code first, digits only
  instagram: "__rutwek", // Username without the @. The Instagram button is hidden while this is empty.
  resume: "/Rutwek_Hirwe_Resume.pdf", // Made from resume/resume.html
};

// One entry per company, newest first. Roles inside a company are newest first too.
export const experience = [
  {
    company: "Jade Global",
    url: "https://www.linkedin.com/company/jade-global/",
    logo: jadeGlobal,
    product: {
      name: "Kanverse.ai",
      logo: kanverse,
      url: "https://www.linkedin.com/company/kanverseai/",
      description: "an agentic AI platform for enterprise workflows",
    },
    achievements: [
      "Built the agentic AI platform with Python, LlamaIndex, Next.js and vector databases",
      "Developed 20+ AI agents that turn unstructured documents into structured data",
      "Designed a long-term memory framework that improved agent accuracy by 60%",
      "Built agent orchestration APIs in FastAPI, improving API performance by 25%",
      "Designed an action framework that supports 100+ configurable application actions",
      "Connected services in real time with Kafka, Azure Event Hub and Redis Pub/Sub",
    ],
    period: "Mar 2023 - Present",
    location: "Pune, Maharashtra",
    roles: [
      { title: "Consultant", date: "Aug 2026 - Present", current: true },
      {
        title: "Senior Associate Consultant",
        date: "Jul 2025 - Aug 2026",
        award: "Jade Edge Award, Q1 FY2027",
        skills: ["Agentic AI"],
      },
      {
        title: "Associate Consultant",
        date: "Jul 2023 - Jul 2025",
        award: "Most Valuable Player Award, Q4 FY2025",
        skills: ["Python", "Software Design"],
      },
      { title: "Software Engineer Intern", date: "Mar 2023 - Jul 2023" },
    ],
  },
  {
    company: "Skilzen",
    url: "https://www.linkedin.com/company/skilzen/",
    logo: skilzen,
    achievements: [
      "Developed backend services with Python and Next.js, deployed on AWS",
      "Integrated Directus and Outline CMS to manage content for a SaaS platform",
      "Improved CI/CD pipelines, raising developer productivity by 75%",
    ],
    location: "Hyderabad, Telangana (remote)",
    roles: [
      { title: "Full-stack Developer Intern", date: "Jun 2022 - Dec 2022", skills: ["React.js", "AWS CloudFormation"] },
    ],
  },
  {
    company: "QDS Pro",
    url: "https://www.linkedin.com/company/qds-pro/",
    logo: qdsPro,
    location: "Mumbai, Maharashtra",
    roles: [{ title: "Frontend Developer Intern", date: "Nov 2019 - Jan 2020" }],
  },
];

export const leadership = [
  { title: "Website Team Head", subtitle: "IEEE Pune Section", date: "Mar 2021 - Feb 2022" },
  { title: "Technical Secretary", subtitle: "Student Development Cell, G.H. Raisoni College", date: "Jan 2020 - May 2021" },
  { title: "Chairperson", subtitle: "GHRCEM IEEE Student Branch", date: "Jan 2020 - Mar 2021" },
];

export const education = [
  {
    title: "B.Tech. (IT)",
    subtitle: "G.H. Raisoni College of Engineering and Management, Savitribai Phule Pune University. CGPA 9.28/10",
    date: "2019 - 2023",
  },
  { title: "HSC, Science", subtitle: "Shri Shivaji Science College, Amravati", date: "2016 - 2018" },
  { title: "SSC", subtitle: "Vidyaniketan English School", date: "2006 - 2016" },
];

// Business problems, and work that shows how they get solved.
export const problems = [
  {
    title: "Your team retypes documents by hand",
    text: "I've built 20+ AI agents that read unstructured documents and hand back clean, structured data.",
  },
  {
    title: "Your systems don't talk to each other",
    text: "I connect them with APIs and event streams, using Kafka, Azure Event Hub and Redis, so data stays in sync.",
  },
  {
    title: "Leads and follow-ups slip through",
    text: "I built a calling CRM on top of a Google Sheet that shares leads, schedules follow-ups and checks results.",
  },
  {
    title: "You want AI without leaking data",
    text: "I built a guardrail that checks prompts for confidential information before an AI assistant sees them.",
  },
];

// Skills without an `icon` are shown as text only.
export const skillGroups = [
  {
    name: "AI & agents",
    skills: ["Agentic AI", "LlamaIndex", "RAG", "OpenAI Agents", "ReAct", "Vector databases", "Claude Code"].map((name) => ({ name })),
  },
  {
    name: "Full stack",
    skills: [
      { name: "Python", icon: python },
      { name: "FastAPI" },
      { name: "Node.js", icon: nodejs },
      { name: "Express" },
      { name: "Next.js", icon: next },
      { name: "React", icon: react },
      { name: "Vue.js", icon: vuejs },
      { name: "Tailwind CSS", icon: tailwindcss },
      { name: "Framer Motion", icon: motion },
      { name: "WebSockets" },
    ],
  },
  {
    name: "Data, messaging & cloud",
    skills: [
      { name: "MongoDB", icon: mongodb },
      { name: "MySQL" },
      { name: "Redis", icon: redis },
      { name: "Kafka" },
      { name: "BullMQ" },
      { name: "Azure" },
      { name: "AWS" },
      { name: "Docker", icon: docker },
      { name: "Linux", icon: linux },
      { name: "Git", icon: git },
    ],
  },
  {
    name: "Native & hardware",
    skills: ["Swift", "Kotlin", "C++", "ESP32", "Bluetooth LE"].map((name) => ({ name })),
  },
];
