import { Suspense } from "react";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import DeletePostForm from "./DeletePostForm";

const DeletePostDetails = async ({ params }) => {
  const { id } = await params;

  if (!/^[a-f\d]{24}$/i.test(id)) {
    notFound();
  }

  const post = await prisma.post.findUnique({ where: { id } });

  if (!post) {
    notFound();
  }

  return (
    <DeletePostForm
      post={{ id: post.id, title: post.title,}}
    />
  );
};

const DeletePostPage = ({ params }) => (
  <main>
    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black">
      Delete Post
    </h1>
    <div className="mt-4">
      <Suspense fallback={<p>Loading post...</p>}>
        <DeletePostDetails params={params} />
      </Suspense>
    </div>
  </main>
);

export default DeletePostPage;
