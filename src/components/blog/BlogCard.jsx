import Link from "next/link";

const BlogCard = ({ slug, title, publishedAt }) => {
  return (
    <div className="card bg-white w-4xl shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>
          Published on:{" "}
          {new Date(publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <div className="card-actions justify-end">
          <Link href={`/blog/${slug}`} className="btn btn-primary">
            View Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
