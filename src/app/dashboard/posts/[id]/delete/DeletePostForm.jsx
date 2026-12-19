"use client";

import Link from "next/link";
import { useActionState } from "react";
import { deletePost } from "@/actions/PostActions";

const DeletePostForm = ({ post }) => {
  const [state, formAction, isPending] = useActionState(
    deletePost.bind(null, post.id),
    { error: null, success: false },
  );

  return (
    <form action={formAction} className="card max-w-3xl bg-base-100 shadow-sm">
      <div className="card-body flex flex-col justify-center gap-3">
        {state.error && (
          <div role="alert" className="alert alert-error">
            {state.error}
          </div>
        )}
        <h2 className="text-2xl font-semibold text-white">Confirm Delete?</h2>
        <h3 className="text-lg font-semibold text-gray-300">
          {post.title}
        </h3>
        
        <div className="card-actions justify-between">
          <Link href="/dashboard/posts" className="btn btn-ghost">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isPending}
            className="btn btn-primary"
          >
            {isPending ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default DeletePostForm;
