import { Suspense } from "react";
import Image from "next/image";

const blogs = [
  {
    id: 1,
    title: "Getting Started with Next.js: A Complete Guide",
    slug: "getting-started-with-nextjs",
    description:
      "Learn how to build modern web applications with Next.js. Explore routing, server components, layouts, and more.",
    category: "Web Development",
    author: "John Doe",
    authorImage: "https://i.pravatar.cc/150?img=12",
    publishedAt: "2026-12-01",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    featured: true,
    tags: ["Next.js", "React", "JavaScript"],
  },
  {
    id: 2,
    title: "10 JavaScript Tips Every Developer Should Know",
    slug: "10-javascript-tips-for-developers",
    description:
      "Improve your JavaScript skills with these practical tips, tricks, and modern coding techniques.",
    category: "JavaScript",
    author: "Sarah Wilson",
    authorImage: "https://i.pravatar.cc/150?img=47",
    publishedAt: "2026-11-25",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800",
    featured: false,
    tags: ["JavaScript", "Programming", "Tips"],
  },
  {
    id: 3,
    title: "Understanding React Server Components",
    slug: "understanding-react-server-components",
    description:
      "Discover how React Server Components work and how they can improve your application's performance.",
    category: "React",
    author: "Michael Brown",
    authorImage: "https://i.pravatar.cc/150?img=11",
    publishedAt: "2026-11-20",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
    featured: true,
    tags: ["React", "Server Components", "Next.js"],
  },
  {
    id: 4,
    title: "Building REST APIs with Node.js and Express",
    slug: "building-rest-apis-nodejs-express",
    description:
      "A practical guide to creating scalable REST APIs using Node.js, Express, middleware, and MongoDB.",
    category: "Backend Development",
    author: "David Miller",
    authorImage: "https://i.pravatar.cc/150?img=13",
    publishedAt: "2026-11-15",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800",
    featured: false,
    tags: ["Node.js", "Express", "API"],
  },
  {
    id: 5,
    title: "The Future of AI in Web Development",
    slug: "future-of-ai-in-web-development",
    description:
      "Explore how artificial intelligence is transforming web development workflows and helping developers build smarter applications.",
    category: "Artificial Intelligence",
    author: "Emily Johnson",
    authorImage: "https://i.pravatar.cc/150?img=44",
    publishedAt: "2026-11-10",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
    featured: true,
    tags: ["AI", "Web Development", "Technology"],
  },
  {
    id: 6,
    title: "Mastering Tailwind CSS for Modern UI Design",
    slug: "mastering-tailwind-css",
    description:
      "Learn how to create beautiful, responsive interfaces faster using Tailwind CSS utility classes and reusable components.",
    category: "CSS & Design",
    author: "Alex Morgan",
    authorImage: "https://i.pravatar.cc/150?img=15",
    publishedAt: "2026-11-05",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800",
    featured: false,
    tags: ["Tailwind CSS", "CSS", "UI Design"],
  },
  {
    id: 7,
    title: "MongoDB Aggregation Pipeline Explained",
    slug: "mongodb-aggregation-pipeline-explained",
    description:
      "Understand MongoDB aggregation stages with practical examples of filtering, grouping, sorting, and joining data.",
    category: "Database",
    author: "Chris Anderson",
    authorImage: "https://i.pravatar.cc/150?img=14",
    publishedAt: "2026-10-28",
    readTime: "11 min read",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800",
    featured: false,
    tags: ["MongoDB", "Database", "Backend"],
  },
  {
    id: 8,
    title: "How to Become a Better Problem Solver as a Developer",
    slug: "become-a-better-problem-solver",
    description:
      "Practical strategies to improve logical thinking, debugging skills, and your overall software engineering mindset.",
    category: "Career",
    author: "Sophia Taylor",
    authorImage: "https://i.pravatar.cc/150?img=49",
    publishedAt: "2026-10-20",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
    featured: true,
    tags: ["Career", "Programming", "Productivity"],
  },
];

const getBlogBySlug = (slug) => blogs.find((blog) => blog.slug === slug);
const getDateFormat = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const BlogDetails = async ({ params }) => {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  return (
    <div className="w-full flex flex-col items-center justify-center border-4 border-gray-200 rounded-lg py-8 px-4 sm:px-6 lg:px-8">
      <div className="card bg-white shadow-sm">
        <div className="card-body">
          <h2 className="card-title">{blog.title}</h2>

          <p className="text-base text-gray-500">
            {" "}
            Published on: {getDateFormat(blog.publishedAt)} | Read time:{" "}
            {blog.readTime}
          </p>
          <p className="text-base text-gray-500">Author: {blog.author}</p>
          <Image
            className="rounded-lg"
            src={blog.image}
            alt={blog.title}
            width={650}
            height={350}
          />
          <p className="text-base text-black" >{blog.description}</p>
          <p className="font-semibold">Tags: {blog.tags.join(", ")}</p>
        </div>
      </div>
    </div>
  );
};

const BlogPage = ({ params }) => (
  <Suspense
    fallback={
      <div
        role="status"
        className="w-full flex flex-col items-center justify-center border-4 border-gray-200 rounded-lg py-8 px-4 sm:px-6 lg:px-8"
      >
        Loading blog post...
      </div>
    }
  >
    <BlogDetails params={params} />
  </Suspense>
);

export default BlogPage;
