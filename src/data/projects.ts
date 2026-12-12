export type Project = {
  name: string;
  description: string;
  subDescription?: string;
  href: string;
  image: string | null;
};

export const projects: Project[] = [
  {
    name: "Cinebook",
    description:
      "Social movie logging app. Rate, log, and share your movie taste with friends.",
    subDescription: "React Native · Supabase",
    href: "https://github.com/jonathanlambertt/cinebook",
    image: "/images/cinebook-thumbnail.png",
  },
  {
    name: "Tabletop.sh",
    description: "Board game meetup website for the Tri-Cities.",
    subDescription: "React · Supabase",
    href: "https://tabletop.sh/",
    image: null,
  },
  {
    name: "PicturePool",
    description:
      "Group photo sharing tool. Built during my time at Stanford University.",
    subDescription: "HTML/CSS · Python",
    href: "https://github.com/lab-w/Snapool",
    image: null,
  },
];
