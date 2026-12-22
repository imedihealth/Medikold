import Link from "next/link";
import { buildBlogPostPath, resolveArticleDates } from "@/lib/blog-seo";
import type { BlogPost } from "@/lib/blog-seo";

type RelatedBlogLinksProps = {
  posts: BlogPost[];
  eyebrow?: string;
  title?: string;
};

const getExcerpt = (post: BlogPost) =>
  post.excerpt ||
  post.metaDescription ||
  "Read this Medikold guide for practical home healthcare planning and service preparation.";

export default function RelatedBlogLinks({
  posts,
  eyebrow = "Related health guides",
  title = "Helpful reads before you book",
}: RelatedBlogLinksProps) {
  if (posts.length === 0) return null;

  return (
    <section className="mb-14" aria-labelledby="related-blog-guides">
      <div className="mb-7">
        <span
          className="inline-block font-bold uppercase tracking-widest text-theme-primary mb-3"
          style={{ fontSize: "13px", letterSpacing: "0.1em" }}
        >
          {eyebrow}
        </span>
        <h2
          id="related-blog-guides"
          className="font-bold text-slate-900"
          style={{ fontSize: "30px", lineHeight: "1.2" }}
        >
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {posts.map((post) => {
          const dates = resolveArticleDates(post);
          return (
            <Link
              key={post.slug}
              href={buildBlogPostPath(post.slug)}
              className="group rounded-2xl border border-slate-200 bg-white p-5 no-underline transition-all hover:border-theme-primary/30 hover:shadow-[0_14px_32px_rgba(15,23,42,0.08)]"
            >
              <div className="mb-4 flex flex-wrap items-center gap-2 text-slate-500" style={{ fontSize: "12px" }}>
                {post.category && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-bold uppercase tracking-wide text-slate-600">
                    {post.category}
                  </span>
                )}
                {dates.isUpdated && dates.modifiedIso && dates.publishedIso ? (
                  <span>
                    Updated <time dateTime={dates.modifiedIso}>{dates.shortModifiedLabel}</time>
                    {" · "}Published <time dateTime={dates.publishedIso}>{dates.shortPublishedLabel}</time>
                  </span>
                ) : dates.publishedIso ? (
                  <time dateTime={dates.publishedIso}>{dates.shortPublishedLabel}</time>
                ) : dates.modifiedIso ? (
                  <span>
                    Updated <time dateTime={dates.modifiedIso}>{dates.shortModifiedLabel}</time>
                  </span>
                ) : null}
              </div>
              <h3
                className="mb-3 font-bold text-slate-900 transition-colors group-hover:text-theme-primary"
                style={{ fontSize: "18px", lineHeight: "1.32" }}
              >
                {post.title}
              </h3>
              <p className="mb-0 text-slate-600" style={{ fontSize: "14px", lineHeight: "1.65" }}>
                {getExcerpt(post)}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
