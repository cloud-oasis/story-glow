import type { Person } from "@/data/stories";

export function StoriesBar({ people, isSeen, onOpen }: { people: Person[]; isSeen: (p: Person) => boolean; onOpen: (i: number) => void }) {
  return (
    <div className="flex gap-4 overflow-x-auto px-4 py-3 [scrollbar-width:none]">
      {people.map((p, i) => {
        const seen = isSeen(p);
        return (
          <button key={p.id} onClick={() => onOpen(i)} className="flex shrink-0 flex-col items-center gap-1.5" aria-label={`Open ${p.name}'s story`}>
            <span className={`rounded-full p-[2.5px] ${seen ? "bg-ring-seen" : "bg-story-ring"}`}>
              <span className="block rounded-full bg-background p-[2.5px]">
                <img src={p.avatar} alt="" className="h-16 w-16 rounded-full bg-muted object-cover" />
              </span>
            </span>
            <span className={`w-18 truncate text-xs font-semibold ${seen ? "text-muted-foreground" : "text-foreground"}`}>{p.name}</span>
          </button>
        );
      })}
    </div>
  );
}
