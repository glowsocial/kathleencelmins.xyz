import { getAllPosts } from "@/lib/posts";
import Link from "next/link";
import PostCard, { formatDate } from "../components/PostCard";
import { doodleForPost } from "../components/doodles";

export const metadata = {
  title: "Writing",
  description: "Essays, reflections, and thoughts by Kathleen Celmins.",
};

const cameraEssays = {
  "firing-the-gatekeeper":
    "“Voiceovers instead of my face.” I ask when staying off camera became a rule I followed.",
  "waiting-for-permission":
    "After a friend hears me downplay what I know about marketing, I make a plan. “I'll lower the stakes at first.”",
  "where-does-confidence-come-from":
    "By now I’m sending prospects unlisted videos. Sharing my screen is something I can practice. “I need reps, that's all.”",
};

export default function WritingPage() {
  const posts = getAllPosts();
  const collection = posts.filter((post) => Object.hasOwn(cameraEssays, post.slug)).reverse();

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Writing</h1>
        <p className="page-description">
          Everything I&rsquo;ve put to page. Essays, reflections, half-formed
          thoughts that turned into something.
        </p>
      </div>

      {collection.length === 3 && (
        <section className="essay-collection" aria-labelledby="camera-question">
          <h2 id="camera-question">What gets me in front of the camera?</h2>
          <ol>
            {collection.map((post) => (
              <li key={post.slug}>
                <time className="meta" dateTime={post.date}>{formatDate(post.date)}</time>
                <Link href={`/writing/${post.slug}`}>{post.title}</Link>
                <p>{cameraEssays[post.slug]}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {posts.length > 0 ? (
        <div className="posts-list">
          <h2 className="feed-heading">All essays</h2>
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} doodle={doodleForPost(posts, post.slug)} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>Nothing here yet. The first entry is the hardest.</p>
        </div>
      )}
    </div>
  );
}
