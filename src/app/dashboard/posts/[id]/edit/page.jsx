import { Suspense } from "react";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import EditPostForm from "./EditPostForm";

const EditPostDetails = async ({ params }) => {
  const { id } = await params;

  if (!/^[a-f\d]{24}$/i.test(id)) {
    notFound();
  }

  const post = await prisma.post.findUnique({ where: { id } });

  if (!post) {
    notFound();
  }

  return (
    <EditPostForm
      post={{ id: post.id, title: post.title, content: post.content }}
    />
  );
};

const EditPostPage = ({ params }) => (
  <main>
    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black">
      Edit Post
    </h1>
    <div className="mt-4">
      <Suspense fallback={<p>Loading post...</p>}>
        <EditPostDetails params={params} />
      </Suspense>
    </div>
  </main>
);

export default EditPostPage;
