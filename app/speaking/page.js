import styles from "./speaking.module.css";

const title = "Build a One-Person Marketing Team with AI";
const description =
  "A workshop for business owners who do their own marketing. See slides from Kathleen Celmins’s Venture Café Phoenix talk and invite her to speak.";

export const metadata = {
  title: `Speaking · ${title}`,
  description,
  openGraph: { title, description, url: "/speaking" },
};

export default function SpeakingPage() {
  return (
    <article className="read-container about-content">
      <h1>Build a <span className={styles.keepTogether}>One-Person</span> Marketing Team with AI</h1>
      <p className="manifesto-text">
        When you run the business and write the marketing, a first draft helps.
        But how do you know you can use it? In this workshop I show owners how
        to give AI the facts and catch a promise their business can’t keep.
      </p>

      <a
        className="btn btn-primary"
        href="https://kathleenscalendar.paperform.co/?3ne3d=Speaking%20invitation"
      >
        Book 15 minutes to discuss your event
      </a>

      <figure className={styles.example}>
        <video
          controls
          playsInline
          muted
          preload="metadata"
          poster="/speaking/google-profile.webp"
          aria-label="Workshop slides showing how to check an AI draft of a Google Business Profile"
          width="1200"
          height="810"
        >
          <source src="/speaking/google-profile.mp4" type="video/mp4" />
          <track kind="captions" src="/speaking/google-profile.vtt" srcLang="en" label="English" default />
        </video>
        <figcaption>
          Three slides from my workshop at Venture Café Phoenix, October 29, 2026.
          Silent, 30 seconds.
        </figcaption>
      </figure>

      <h2>Would you publish this draft?</h2>
      <p>
        I give AI the words from my homepage and ask it to describe my business
        for Google. The draft says, “Publishing plans handle scheduling and
        posting too.” I’d keep those first two words. Take them out and I’ve
        promised to post for customers who bought posts to publish themselves.
      </p>
    </article>
  );
}
