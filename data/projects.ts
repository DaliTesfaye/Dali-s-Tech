
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: "Web Apps" | "Mobile" | "SaaS" | "AI Agents" | "Games";
  skills: string[];
  liveDemo: string;
  github: string;
}

export const projects: Project[] = [
  {
    id: "project-1",
    title: "XO Store",
    description:
      "A full-stack clothing e-commerce platform where customers can browse products, explore variants and manage their shopping carts. Built with a dedicated backend and database to support the complete shopping experience.",
    image: "https://i.ibb.co/LDd6yNdp/1.png",
    category: "Web Apps",
    skills: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB"],
    liveDemo: "https://xostore.netlify.app/",
    github: "https://github.com/DaliTesfaye/xo-store-frontend",
  },
  {
    id: "project-2",
    title: "Guerrilla Com",
    description:
      "A modern website for a communication agency, designed to present its services and strengthen its online presence through a clear visual identity, responsive layouts and a smooth browsing experience.",
    image:
      "https://plain-weur-prod-public.komododecks.com/202608/12/xzu7di5Vdn3IebGAjhOX/image.png",
    category: "Web Apps",
    skills: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB"],
    liveDemo: "https://guerrilla-com-frontend.vercel.app/",
    github: "https://github.com/DaliTesfaye/guerrilla-com-frontend",
  },
  {
    id: "project-3",
    title: "El Mazaraa - Spin Wheel",
    description:
      "An offline-ready prize wheel application developed for El Mazaraa Company and used at a real event. It features local data persistence, prize management, spin history and a voucher workflow designed for on-site use.",
    image:
      "https://plain-weur-prod-public.komododecks.com/202608/12/S1Cqlc9DFQClIylvqcOd/image.png",
    category: "Games",
    skills: ["React.js", "PWA", "IndexedDB"],
    liveDemo: "https://mazraa-roue.netlify.app/",
    github: "https://github.com/DaliTesfaye/Spin-Wheel",
  },
];
