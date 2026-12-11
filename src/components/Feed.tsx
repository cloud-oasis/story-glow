import { Heart, MessageCircle, Send } from "lucide-react";
import { people, posts } from "@/data/stories";

export function Feed() {
  return (
    <div className="flex flex-col gap-6 pb-10">
      {posts.map((post) => {
        const p = people.find((x) => x.id === post.person);
        if (!p) return null;
        return (
          <article key={post.id}>
            <div className="flex items-center gap-3 px-4 py-2">
              <img src={p.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
              <span className="text-sm font-bold">{p.name}</span>
            </div>
            <img src={post.image} alt={post.caption} loading="lazy" className="aspect-[4/5] w-full bg-muted object-cover" />
            <div className="flex gap-4 px-4 pt-3"><Heart className="h-6 w-6" /><MessageCircle className="h-6 w-6" /><Send className="h-6 w-6" /></div>
            <p className="px-4 pt-2 text-sm font-bold">{post.likes.toLocaleString("en-US")} likes</p>
            <p className="px-4 text-sm"><span className="font-bold">{p.name}</span> {post.caption}</p>
          </article>
        );
      })}
    </div>
  );
}
