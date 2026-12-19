"use client";

import Link from "next/link";
import { useActionState } from "react";
import { updatePost } from "@/actions/PostActions";

const EditPostForm = ({ post }) => {
  const [state, formAction, isPending] = useActionState(
    updatePost.bind(null, post.id),
    { error: null },
  );

  return (
    <form action={formAction} className="card max-w-3xl bg-base-100 shadow-sm text-white">
      <div className="card-body">
        {state.error && (
          <div role="alert" className="alert alert-error">
            {state.error}
          </div>
        )}

        <label htmlFor="title" className="label">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={post.title}
          required
          className="input w-full"
        />

        <label htmlFor="content" className="label">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          defaultValue={post.content ?? ""}
          className="textarea min-h-32 w-full"
        />

        <div className="card-actions justify-end">
          <Link href="/dashboard/posts" className="btn btn-ghost">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isPending}
            className="btn btn-primary"
          >
            {isPending ? "Saving..." : "Save changes"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default EditPostForm;
