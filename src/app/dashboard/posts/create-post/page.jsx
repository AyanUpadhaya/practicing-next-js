"use client";
import { useActionState } from "react";
import { createPost } from "@/actions/PostActions";

const CreatePost = () => {
  const initialState = {
    error: null,
  };

  const [state, formAction, isPending] = useActionState(
    createPost,
    initialState,
  );

  return (
    <main>
      <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black">
        Create Post
      </h1>
      <div className="mt-4">
        <form action={formAction} className="flex flex-col gap-3 max-w-5xl">
          {/* Error Banner at the Head of the Form */}
          {state.error && (
            <div
              role="alert"
              className="rounded-md bg-red-50 p-3 text-sm text-red-700 border border-red-200"
            >
              {state.error}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <input
              type="text"
              name="title"
              placeholder="Enter title"
              className="input w-full bg-white text-black border border-gray-300"
            />
            <textarea
              className="textarea h-24 w-full bg-white text-black border border-gray-300"
              name="content"
              placeholder="content"
            ></textarea>
            <button
              disabled={isPending}
              type="submit"
              className="btn btn-primary"
            >
              {isPending ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CreatePost;
