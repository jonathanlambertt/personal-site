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
    subDescription: "Built with React and Firebase.",
    href: "https://github.com/jonathanlambertt/movie-log",
    image: "/images/cinebook-thumbnail-v2.png",
  },
  {
    name: "Strivvy",
    description: "Link sharing iOS app built with React Native and Django.",
    subDescription: "A project to help users share links and content.",
    href: "https://github.com/jonathanlambertt/strivvy-frontend/tree/main",
    image: "/images/strivvy-thumbnail-v2.png",
  },
  {
    name: "Tabletop.sh",
    description: "Board game meetup website for the Tri-Cities.",
    subDescription: "A platform for board game enthusiasts to meet and play.",
    href: "https://tabletop.sh/",
    image: null,
  },
  {
    name: "PicturePool",
    description:
      "Group photo sharing tool. Built during my time at Stanford University.",
    subDescription: "A tool for sharing and organizing group photos.",
    href: "https://github.com/lab-w/Snapool",
    image: null,
  },
];
