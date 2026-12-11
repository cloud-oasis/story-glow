export type Slide =
  | { id: string; type: "image"; src: string; minutesAgo: number }
  | { id: string; type: "text"; text: string; bg: string; minutesAgo: number };

export type Person = { id: string; name: string; avatar: string; slides: Slide[] };

const img = (id: string, minutesAgo: number): Slide => ({
  id,
  type: "image",
  src: `stories/${id}.svg`,
  minutesAgo,
});

export const people: Person[] = [
  { id: "maya", name: "Maya", avatar: "stories/maya.svg", slides: [img("maya1", 42), img("maya2", 35), { id: "maya-t", type: "text", text: "Best weekend ever ☀️", bg: "var(--story-bg-1)", minutesAgo: 30 }] },
  { id: "leo", name: "Leo", avatar: "stories/leo.svg", slides: [img("leo1", 120), img("leo2", 95)] },
  { id: "aiko", name: "Aiko", avatar: "stories/aiko.svg", slides: [img("aiko1", 200), img("aiko2", 180), { id: "aiko-t", type: "text", text: "Tokyo never sleeps", bg: "var(--story-bg-2)", minutesAgo: 170 }] },
  { id: "sam", name: "Sam", avatar: "stories/sam.svg", slides: [img("sam1", 300), { id: "sam-t", type: "text", text: "New playlist drops Friday 🎧", bg: "var(--story-bg-3)", minutesAgo: 290 }, img("sam2", 260)] },
  { id: "nora", name: "Nora", avatar: "stories/nora.svg", slides: [img("nora1", 400), img("nora2", 380)] },
  { id: "kofi", name: "Kofi", avatar: "stories/kofi.svg", slides: [img("kofi1", 600), img("kofi2", 540), { id: "kofi-t", type: "text", text: "Who's up for a game tonight?", bg: "var(--story-bg-1)", minutesAgo: 520 }] },
  { id: "ines", name: "Inés", avatar: "stories/ines.svg", slides: [img("ines1", 800), img("ines2", 760)] },
];

export const posts = [
  { id: "p1", person: "maya", image: "stories/maya1.svg", caption: "Chasing sunsets again 🌅", likes: 1284 },
  { id: "p2", person: "aiko", image: "stories/aiko1.svg", caption: "Rainy nights in Shinjuku", likes: 932 },
  { id: "p3", person: "nora", image: "stories/nora1.svg", caption: "Lost in the fog, found peace", likes: 611 },
  { id: "p4", person: "kofi", image: "stories/kofi2.svg", caption: "Golden hour hoops 🏀", likes: 2047 },
];

export function timeAgo(min: number) {
  if (min < 60) return `${min}m`;
  return `${Math.floor(min / 60)}h`;
}
