"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Links = () => {
  const pathname = usePathname();

  const navlinks = [
    {
      title: "Contact",
      path: "/contact",
    },
    {
      title: "About",
      path: "/about",
    },
    {
      title: "Blog",
      path: "/blog",
    },
    {
      title: "Dashboard",
      path: "/dashboard",
    },
    {
      title: "Foods",
      path: "/foods",
    },
  ];

  return (
    <>
      {navlinks.map((link, index) => (
        <li key={link.title}>
          <Link
            className={pathname == link.path ? "text-blue-500" : "text-white"}
            href={link.path}
          >
            {link.title}
          </Link>
        </li>
      ))}
    </>
  );
};

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              aria-label="Menu"
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <Links />
          </ul>
        </div>
        <Link href="/" className="btn btn-ghost text-xl">
          PH-Next
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <Links />
        </ul>
      </div>
      <div className="navbar-end">
        <Link href="/login" className="btn">
          Login
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
