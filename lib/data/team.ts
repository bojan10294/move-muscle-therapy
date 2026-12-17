export interface TeamMember {
  id: string;
  /** Key under `about.team.members` in messages/*.json */
  key: string;
  image: string;
  /** Square face crop used for small avatars on service pages */
  avatar: string;
  /** Tailwind object-position class so the face stays in frame when cropped */
  imagePosition: string;
}

export const team: TeamMember[] = [
  {
    id: "luka-tomic",
    key: "luka",
    image: "/images/Luka-nova.jpg",
    avatar: "/images/team/luka-avatar.jpg",
    imagePosition: "object-[70%_45%]",
  },
  {
    id: "slobodan-zivkovic",
    key: "zile",
    image: "/images/Zile.jpeg",
    avatar: "/images/team/zile-avatar.jpg",
    imagePosition: "object-[70%_45%]",
  },
];
