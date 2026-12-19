"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ROUTE_MAPS = {
  dashboard:["/dashboard"],
  users:["/dashboard/users"],
  products:["/dashboard/products"],
  posts:["/dashboard/posts","/dashboard/posts/create-post"],
  home:["/"],
}

const isPathActive = (path,segment)=>ROUTE_MAPS[segment].some((route)=>route===path);

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="drawer-side is-drawer-close:overflow-visible">
      <label
        htmlFor="my-drawer-4"
        aria-label="close sidebar"
        className="drawer-overlay"
      ></label>

      <div className="flex min-h-full flex-col items-start bg-gray-800 is-drawer-close:w-20 is-drawer-open:w-64 is-drawer-open:px-4  is-drawer-close:overflow-visible transition-all duration-300">
        {/* Sidebar content here */}
       
        <ul className="menu w-full grow flex flex-col gap-3">
          {/* List item */}
          <li>
            <Link
              href="/dashboard"
              className={`text-white is-drawer-close:tooltip is-drawer-close:max-w-max is-drawer-close:tooltip-right ${isPathActive(pathname,"dashboard") ? "bg-primary" : ""}`}
              data-tip="Dashboard"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8.25V18a2.25 2.25 0 0 0 2.25 2.25h13.5A2.25 2.25 0 0 0 21 18V8.25m-18 0V6a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 6v2.25m-18 0h18M5.25 6h.008v.008H5.25V6ZM7.5 6h.008v.008H7.5V6Zm2.25 0h.008v.008H9.75V6Z"
                />
              </svg>

              <span className="is-drawer-close:hidden">Dashboard</span>
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/users"
              className={`text-white is-drawer-close:tooltip is-drawer-close:max-w-max is-drawer-close:tooltip-right ${pathname === "/dashboard/users" ? "bg-primary" : ""}`}
              data-tip="Users page"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                />
              </svg>

              <span className="is-drawer-close:hidden">Users</span>
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/products"
              className={`text-white is-drawer-close:tooltip is-drawer-close:max-w-max is-drawer-close:tooltip-right ${isPathActive(pathname,"products") ? "bg-primary" : ""}`}
              data-tip="Products page"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>

              <span className="is-drawer-close:hidden">Products</span>
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/posts"
              className={`text-white is-drawer-close:tooltip is-drawer-close:max-w-max is-drawer-close:tooltip-right ${isPathActive(pathname,"posts") ? "bg-primary" : ""}`}
              data-tip="Posts page"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>

              <span className="is-drawer-close:hidden">Posts</span>
            </Link>
          </li>
          <li>
            <Link
              href="/"
              className={`text-white is-drawer-close:tooltip is-drawer-close:max-w-max is-drawer-close:tooltip-right ${isPathActive(pathname,"home") ? "bg-primary" : ""}`}
              data-tip="Home page"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                />
              </svg>

              <span className="is-drawer-close:hidden">Home</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
