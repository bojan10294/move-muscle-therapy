export interface TeamMember {
  id: string;
  /** Key under `about.team.members` in messages/*.json */
  key: string;
  image: string;
  /** Tailwind object-position class so the face stays in frame when cropped */
  imagePosition: string;
}

export const team: TeamMember[] = [
  {
    id: "luka-tomic",
    key: "luka",
    image: "/images/Luka-nova.jpg",
    imagePosition: "object-[70%_45%]",
  },
  {
    id: "slobodan-zivkovic",
    key: "zile",
    image: "/images/Zile.jpeg",
    imagePosition: "object-[70%_45%]",
  },
];
