import { Github, Linkedin, Mail, Phone } from "lucide-react";

export const workExperienceData = [
  {
    company: "Conscious Foundation",
    role: "Frontend Developer",
    duration: "07/2024 – Present",
    location: "Jaipur, India",
    responsibilities: [
      "Developed and maintained responsive, dynamic frontends.",
      "Integrated backend APIs for seamless user experiences.",
      "Collaborated with backend teams for optimal performance.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Styled Components",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  {
    company: "The Enternurship Network",
    role: "React Developer",
    duration: "03/2024 – 06/2024",
    responsibilities: [
      "Led the design and development of websites using React.js and Tailwind CSS.",
      "Integrated frontend and backend components for seamless functionality.",
      "Collaborated with diverse teams to deliver high-quality projects.",
      "Optimized user experiences through innovative solutions.",
    ],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
      "Styled Components",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
];



export const projectsData = [
  {
    title: "AI-Powered Resume Builder & Job Preparation Platform",
    description:
      "An AI-powered platform that helps users build optimized resumes, prepare for interviews, and evaluate their skills using intelligent automation.",
    image: "/assets/inspire.png",
    technologies: [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "OpenAI API",
      "PDF parsing libraries",
    ],
    liveLink: "https://resume.inspireambitions.com/",
    githubLink: "#",
  },
  {
    title: "Summarize AI",
    description:
      "An AI-powered summarization SaaS platform enabling users to upload PDFs, generate concise summaries, and share them via public links or email for improved workflow efficiency.",
    image: "/assets/summarize.png",
    technologies: [
      "Next.js (TypeScript)",
      "MongoDB",
      "LangChain",
      "Gemini API",
      "Tailwind CSS",
    ],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "YouTube Clone (Backend)",
    description:
      "A scalable video-sharing backend architecture supporting authentication, content management, and engagement features similar to YouTube.",
    image: "/assets/youtube-clone.png",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT Authentication",
      "RESTful APIs",
      "Postman",
      "Cloudinary",
    
    ],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "UltraAura",
    description:
      "An EdTech platform allowing users to purchase courses, stream live classes, and engage with learning materials through an interactive interface.",
    image: "/assets/ultraaura.png",
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Redux",
      "React Router",
    ],
    liveLink: "https://ultraaura.education/home",
    githubLink: "#",
  },
  // {
  //   title: "ResumeIntellect",
  //   description:
  //     "An AI-powered resume builder that enables users to create professional resumes with customizable templates and AI-assisted optimization.",
  //   image: "/assets/resume-intellect.png",
  //   technologies: [
  //     "Next.js",
  //     "Tailwind CSS",
  //     "Redux",
  //     "React Quill",
  //   ],
  //   liveLink: "https://resumeintellect.com",
  //   githubLink: "#",
  // },
];


export const skillsData = [
  { name: "React", icon: "/icons/react.svg" },
  { name: "Next.js", icon: "/icons/nextjs.svg" },
  { name: "Node.js", icon: "/icons/nodejs2.svg" },
  { name: "Express", icon: "/icons/express3.svg" },
  { name: "MongoDB", icon: "/icons/mongodb2.svg" },
  { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg" },
  { name: "TypeScript", icon: "/icons/typescript.svg" },
  { name: "JavaScript", icon: "/icons/javascript.svg" },
  { name: "HTML5", icon: "/icons/html5.svg" },
  { name: "CSS3", icon: "/icons/css3.svg" },
  { name: "Git", icon: "/icons/git.svg" },
  { name: "Docker", icon: "/icons/docker.svg" },
]

export const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "kashyap1strishi@gmail.com",
    href: "mailto:kashyap1strishi@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/rishi-kashyap",
    href: "https://www.linkedin.com/in/rishi-kashyap-420a10218/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/rishi-kashyap",
    href: "https://github.com/Rishikashyap007",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9878402898",
    href: "tel:+919878402898",
  },
]


