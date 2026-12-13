import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const links = [
  { href: "/", label: "Home" },
  { href: "/research", label: "Research" },
  { href: "/embed-models", label: "Embed models" },
  { href: "/blog", label: "Blog" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="mx-auto flex max-w-3xl flex-col items-start px-6 py-24 md:py-32">
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
            404 · Not found
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
            This page does not exist.
          </h1>
          <p className="mt-4 max-w-xl text-neutral-600">
            The URL may have changed, or the page may never have existed. These
            are the parts of the site worth starting from:
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-900 hover:text-black"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
