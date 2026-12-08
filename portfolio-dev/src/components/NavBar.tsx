import { useEffect, useState } from "react";
import ThemeController from "./ThemeController";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#tech", label: "Tech Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const useActiveSection = () => {
  const [active, setActive] = useState("#hero");
  useEffect(() => {
    const els = links
      .map((l) => document.querySelector(l.href))
      .filter((e): e is Element => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive("#" + hit.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return active;
};

const NavBar = () => {
  const active = useActiveSection();
  return (
    <div className="sticky top-0 z-50 navbar bg-base-100/80 backdrop-blur-md border-b border-base-content/10 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <button
            type="button"
            tabIndex={0}
            aria-label="Open navigation menu"
            className="btn btn-ghost lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </button>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={active === l.href ? "menu-active" : ""}
                  aria-current={active === l.href ? "location" : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a href="#hero" className="text-sm ml-5 font-semibold uppercase">
          Adithya Shenal
        </a>
      </div>
      <nav className="navbar-center hidden lg:flex" aria-label="Primary">
        <ul className="menu menu-horizontal px-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                  href={l.href}
                  className={active === l.href ? "menu-active" : ""}
                  aria-current={active === l.href ? "location" : undefined}
                >
                  {l.label}
                </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="navbar-end pr-3">
        <ThemeController />
      </div>
    </div>
  );
};

export default NavBar;
