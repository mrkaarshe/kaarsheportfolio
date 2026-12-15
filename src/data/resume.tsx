import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Docker } from "@/components/ui/svgs/docker";

type Skill = {
  name: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
};

type SkillGroup = {
  category: string;
  items: readonly Skill[];
};

type Hackathon = {
  title: string;
  dates: string;
  location: string;
  description: string;
  image?: string;
  icon?: string;
  win?: string;
  mlh?: string;
  links: readonly { title: string; icon: ReactNode; href: string }[];
};

const skills: readonly SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      { name: "React.js", icon: ReactLight },
      { name: "Next.js", icon: NextjsIconDark },
      {name: "Vue.js"},
      { name: "Nuxt.js" },
      { name: "HTML" },
      { name: "CSS" },
      {name: "Bootstrap" },
      {name:"shadcn/ui"},
      { name: "Tailwind CSS" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: Nodejs },
      { name: "Express.js" },
      { name: "Golang", icon: Golang },
      {name:"bun"},
      {name:"honoJs"},
      { name: "Gin" },
      { name: "Python", icon: Python },
      { name: "REST APIs" }
    ],
  },
  {
    category: "Programming Languages",
    items: [
      { name: "JavaScript" },
      { name: "Python", icon: Python },
      { name: "Go", icon: Golang },
      { name: "TypeScript" },
      { name: "C++" },
      {name:"java"},
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "PostgreSQL" },
      { name: "Redis" },
    ],
  },
  {
    category: "DevOps & Tools",
    items: [
      { name: "Docker", icon: Docker },
      { name: "CI/CD" },
      { name: "Git" },
      { name: "GitHub" },
      {name:"Kubernetes"},
      { name: "Postman" },
      { name: "Figma" },
      { name: "Deployment" },
    ],
  },
  {
    category: "AI & Modern Tools",
    items: [
      { name: "Claude (Opus)" },
      { name: "Cursor" },
      { name: "AI-Assisted Development" },
    ],
  },
  {
    category: "Operating Systems",
    items: [
      { name: "Linux (Ubuntu, Mint, Arch, Kali, omarchy)" },
      { name: "Windows" },
      { name: "Terminal(bash, zsh, fish)" },
    ],
  },
  {
    category: "Computer Science",
    items: [
      { name: "Data Structures & Algorithms" },
      { name: "Backend Development" },
      { name: "API Integration" },
    ],
  },
];

// No hackathons to list yet. Add entries here and the section appears automatically.
const hackathons: readonly Hackathon[] = [];

export const DATA = {
  name: "Ismail Hassan Kaarshe",
  initials: "IK",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "Mogadishu, Somalia",
  locationLink: "https://www.google.com/maps/place/Mogadishu",
  title: "Full-Stack Software Developer",
  description:
    "Full-Stack Software Developer based in Mogadishu, Somalia. I build complete web applications, backend systems, and API integrations.",
  summary:
    "Full-Stack Software Developer with hands-on experience building complete web applications, developing backend systems, integrating APIs, debugging software issues, and deploying production-ready applications. Skilled in React.js, Next.js, Node.js, Golang, Python, and modern database technologies. Experienced across frontend and backend development, API integration, and DevOps tooling. A self-driven learner: most of my professional skills are self-taught, and whenever I find a gap in my knowledge I research it, study it, and apply it in real projects. Currently learning Flutter to expand into mobile development, and always eager to learn new technologies that strengthen my skills.",
  // Add your photo as public/me.png and set this to "/me.png". Until then your initials are shown.
  avatarUrl: "/myImg.jpeg",
  skills,
  languages: [
    { name: "Somali", level: "Fluent" },
    { name: "English", level: "Intermediate" },
    { name: "Arabic", level: "Intermediate" },
  ],
  capabilities: [
    "Independently build complete full-stack web applications",
    "Develop frontend and backend systems",
    "Design and integrate databases",
    "Develop and integrate REST APIs",
    "Debug and troubleshoot software issues",
    "Deploy complete web applications",
    "Self-taught: independently learn new technologies and close knowledge gaps quickly",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "ismailkaarshe@gmail.com",
    tel: "+252611011973",
    telDisplay: "+252 611 011 973",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/mrkaarshe",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/eng-kaarshe-51611b387/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:ismailkaarshe@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  // `start` / `end` are shown as given. Only durations were provided, so no calendar dates are listed.
  work: [
      {
      company: "Wafi",
      href: "https://waafi.com/",
      badges: [],
      location: "",
      title: "Data Structures & Algorithms (DSA) Intern",
      logoUrl: "/wafi.ico",
      start: "6 months",
      end: "",
      description:
        "Participated in Data Structures and Algorithms training, sharpening programming logic and problem-solving skills and strengthening computer science fundamentals.",
    },
    {
      company: "Huud Tech",
      href: "https://huudtechnology.com/",
      badges: [],
      location: "",
      title: "Web Developer Intern",
      logoUrl: "/cropped-Huud.png",
      start: "5 Months",
      end: "",
      description:
        "Working as a web developer intern, building web applications with Node.js on the backend and Vue.js and Nuxt.js on the frontend.",
    },
    {
      company: "SAHAN Solutions",
      href: "https://sahansolutions.com/",
      badges: [],
      location: "",
      title: "Web Developer Intern",
      logoUrl: "/sahan.ico",
      start: "3 Months",
      end: "",
      description:
        "Gained practical web development experience in a professional development environment. Worked with modern web development technologies and strengthened frontend development and software engineering skills.",
    },
    {
      company: "SomCharge",
      href: "https://somcharge.com/",
      badges: [],
      location: "",
      title: "Full-Stack Developer",
      logoUrl: "/somcharge.ico",
      start: "2026",
      end: "active",
      description:
        "Developed and contributed to the company's main website, building and maintaining frontend features in React.js and integrating them with backend APIs. Implemented commission management features for accessing, displaying, and managing commission data. Contributed to the Golang backend. Analyzed, identified, and resolved API-related issues, improving application functionality through debugging and API integration.",
    }
    

  ],
  education: [
    {
      school: "Alabaadir School",
      href: "",
      degree: "",
      logoUrl: "/alabaadir.jpg",
      start: "2015",
      end: "2021",
    },
    {
      school: "Darul Hadith wa Sunnah Institute",
      href: "",
      degree: "",
      logoUrl: "/darulhadhith.jpg",
      start: "2021",
      end: "2025",
    },
    {
      school: "Dero Institute",
      href: "https://deeroinstitute.com/",
      degree: "Diploma in Full Stack Web Development",
      logoUrl: "/deeroIcon.jpg",
      start: "2025",
      end: "2025",
    }
    
    
  ],
  projects: [
    {
      title: "SomCharge",
      href: "https://somcharge.com/",
      dates: "",
      active: true,
      description:
        "Full-stack application built with a React.js frontend and a Golang backend, featuring API integration.",
      technologies: ["React.js", "Golang", "REST APIs"],
      links: [],
      image: "/somchargeCover.png",
      video: "",
    },
    {
      title: "LGO E-Commerce",
      href: "",
      dates: "",
      active: true,
      description:
        "E-commerce web application demonstrating end-to-end full-stack development capabilities.",
      technologies: ["Full-Stack", "E-Commerce"],
      links: [],
      image: "/somchargeCover.png",
      video: "",
    },
  ],
  hackathons,
} as const;
