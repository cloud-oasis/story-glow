import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, Send } from "lucide-react";
import { people } from "@/data/stories";
import { StoriesBar } from "@/components/StoriesBar";
import { StoryViewer } from "@/components/StoryViewer";
import { Feed } from "@/components/Feed";
import { useViewed } from "@/components/useViewed";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Avatar Story — stories from your friends" },
      { name: "description", content: "Tap an avatar to watch full-screen stories from your friends." },
      { property: "og:title", content: "Avatar Story" },
      { property: "og:description", content: "Tap an avatar to watch full-screen stories from your friends." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [open, setOpen] = useState<number | null>(null);
  const { viewed, markViewed } = useViewed();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-md sm:my-6 sm:overflow-hidden sm:rounded-3xl sm:border sm:border-border sm:bg-card">
        <header className="sticky top-0 z-10 flex items-center justify-between bg-background/80 px-4 py-3 backdrop-blur-md sm:bg-card/80">
          <h1 className="bg-story-ring bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">Avatar Story</h1>
          <div className="flex gap-4"><Heart className="h-6 w-6" /><Send className="h-6 w-6" /></div>
        </header>
        <StoriesBar people={people} isSeen={(p) => p.slides.every((s) => viewed.has(s.id))} onOpen={setOpen} />
        <div className="mb-3 h-px bg-border" />
        <Feed />
      </main>
      {open !== null && <StoryViewer people={people} start={open} onClose={() => setOpen(null)} onSeen={markViewed} />}
    </div>
  );
}
