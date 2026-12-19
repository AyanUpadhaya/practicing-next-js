import { Suspense } from "react";
import Link from "next/link";
import prisma from "@/lib/prisma";
export const metadata = {
  title: "Dashboard Posts Page",
  description: "Programming hero next js learning app dashboard posts page",
};

const PostsList = async () => {
  const posts = await prisma.post.findMany();

  return (
    posts.length === 0 ? (
      <p>No posts found.</p>
    ) : (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="card border border-base-300 bg-base-100 shadow-sm"
          >
            <div className="card-body">
              <h2 className="card-title text-white">{post.title}</h2>
              <p className="whitespace-pre-wrap text-white">
                {post.content || "No content provided."}
              </p>
              <p className="text-sm text-base-content/70">
                Created{" "}
                <time dateTime={post.createdAt.toISOString()}>
                  {post.createdAt.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </p>
              <div className="card-actions justify-end">
                <Link
                  href={`/dashboard/posts/${post.id}/delete`}
                  className="btn btn-error btn-sm"
                >
                  Delete
                </Link>
                <Link
                  href={`/dashboard/posts/${post.id}/edit`}
                  className="btn btn-primary btn-sm"
                >
                  Edit
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    )
  );
};

const PostsPage = () => (
  <main>
    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black">
      Posts Page
    </h1>

    <div className="mt-4 flex items-center gap-2">
      <Link href="/dashboard/posts/create-post" className="btn">
        Create Post
      </Link>
    </div>

    <div className="my-4">
      <Suspense fallback={<p>Loading posts...</p>}>
        <PostsList />
      </Suspense>
    </div>
  </main>
);

export default PostsPage;
