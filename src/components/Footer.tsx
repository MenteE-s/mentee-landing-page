import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/MenteE.png"
                alt="MenteE"
                height={24}
                width={27}
                className="h-6 w-auto"
              />
              <span className="text-[15px] font-bold tracking-tight text-neutral-900">
                MenteE
              </span>
            </Link>
            <p className="mt-3 text-[13px] leading-relaxed text-neutral-500">
              MenteE is an umbrella for research aimed at humanity. We take on
              fields where the answer is not settled, build the smallest thing
              that can be checked, and publish the method, the numbers and the
              failures.
            </p>
            <address className="mt-5 text-[12px] not-italic leading-relaxed text-neutral-500">
              <span className="font-medium text-neutral-900">
                Registered office
              </span>
              <br />
              182-184 High Street North, East Ham
              <br />
              London E6 2JA, United Kingdom
              <br />
              Registered in England &amp; Wales · Company No.{" "}
              <a
                href="https://find-and-update.company-information.service.gov.uk/company/17633866"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-black"
              >
                17633866
              </a>
            </address>
          </div>
          <div className="grid grid-cols-2 gap-8 text-[13px] sm:grid-cols-4">
            <div>
              <p className="font-medium text-neutral-900">Company</p>
              <ul className="mt-3 space-y-2 text-neutral-500">
                <li>
                  <Link href="/about" className="hover:text-black">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/#team" className="hover:text-black">
                    Team
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-black">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/research" className="hover:text-black">
                    Research
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-black">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Work</p>
              <ul className="mt-3 space-y-2 text-neutral-500">
                <li>
                  <Link href="/products" className="hover:text-black">
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="/products/swe" className="hover:text-black">
                    MenteE SWE
                  </Link>
                </li>
                <li>
                  <Link href="/products/recruai" className="hover:text-black">
                    RecruAI
                  </Link>
                </li>
                <li>
                  <Link href="/embed-models" className="hover:text-black">
                    Embed Models
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Support</p>
              <ul className="mt-3 space-y-2 text-neutral-500">
                <li>
                  <Link href="/support" className="hover:text-black">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-black">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="hover:text-black">
                    Documentation
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Connect</p>
              <ul className="mt-3 space-y-2 text-neutral-500">
                <li>
                  <a
                    href="https://www.linkedin.com/company/menteeai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/menteeaiorg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black"
                  >
                    X
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/mentee.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/MenteE-s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://huggingface.co/MenteEAI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black"
                  >
                    Hugging Face
                  </a>
                </li>
                <li>
                  <a href="/feed.xml" className="hover:text-black">
                    RSS feed
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-neutral-200 pt-6 text-[12px] text-neutral-400 sm:flex-row">
          <p>© 2026 MenteE. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-black">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-black">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="transition-colors hover:text-black">
                Cookie Policy
              </Link>
            </li>
            <li>
              <a href="/feed.xml" className="transition-colors hover:text-black">
                RSS
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
