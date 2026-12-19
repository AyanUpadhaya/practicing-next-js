"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";

export async function createPost(previousState, formData) {
  const rawFormData = {
    title: formData.get("title"),
    content: formData.get("content"),
  };

  try {
    await prisma.post.create({
      data: rawFormData,
    });
  } catch (error) {
    console.error("Failed to create post:", error);
    return { error: "Could not create post. Please try again." };
  }

  revalidatePath("/dashboard/posts");
  redirect("/dashboard/posts", "replace");
}

export async function updatePost(id, previousState, formData) {
  const title = formData.get("title");
  const content = formData.get("content");

  if (
    typeof id !== "string" ||
    !/^[a-f\d]{24}$/i.test(id) ||
    typeof title !== "string" ||
    !title.trim() ||
    typeof content !== "string"
  ) {
    return {
      error: "Enter a valid title and content.",
    };
  }

  try {
    await prisma.post.update({
      where: { id },
      data: { title: title.trim(), content },
    });
  } catch (error) {
    console.error("Failed to update post:", error);
    return { error: "Could not update post. Please try again." };
  }

  revalidatePath("/dashboard/posts");
  revalidatePath(`/dashboard/posts/${id}/edit`);
  redirect("/dashboard/posts", "replace");
}

export async function deletePost(id, previousState) {
  try {
    await prisma.post.delete({
      where: { id },
    });
  } catch (error) {
    console.error("Failed to delete post:", error);
    return { error: "Could not delete post. Please try again.", success: false };
  }

  revalidatePath("/dashboard/posts");
  redirect("/dashboard/posts");
}