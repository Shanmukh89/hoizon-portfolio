import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { LogoHorizontal } from "@/components/brand/LogoHorizontal";

export function Footer() {
  return (
    <footer className="footer footer--dark ground-inverse">
      <div className="wrap">
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Link className="footer__logo" href="/" aria-label="Hoizon home">
                <LogoHorizontal className="footer-logo-lockup" />
              </Link>
              <p className="footer__lede">
                Custom websites, AI assistants, and maintainable software for teams.
              </p>
            </div>

            <div className="span-2 footer__col">
              <h3>Services</h3>
              <ul>
                <li>
                  <Link href="/services#ai-web-development">Smart Websites</Link>
                </li>
                <li>
                  <Link href="/services#ai-chatbots-assistants">Support Chatbots</Link>
                </li>
                <li>
                  <Link href="/services#ai-agents-automation">AI Task Helpers</Link>
                </li>
                <li>
                  <Link href="/services#custom-software-saas">Custom Software</Link>
                </li>
              </ul>
            </div>

            <div className="span-2 footer__col">
              <h3>Work</h3>
              <ul>
                <li>
                  <Link href="/work/gelafehaus">Gelafehaus</Link>
                </li>
                <li>
                  <Link href="/work/websitesupportbot">WebsiteSupportBot</Link>
                </li>
                <li>
                  <Link href="/work/portfolio">Portfolio</Link>
                </li>
                <li>
                  <Link href="/work">All Projects</Link>
                </li>
              </ul>
            </div>

            <div className="span-2 footer__col">
              <h3>About</h3>
              <ul>
                <li>
                  <Link href="/#process">Our Process</Link>
                </li>
                <li>
                  <Link href="/#industries">Industries</Link>
                </li>
                <li>
                  <Link href="/#about">Studio &amp; Approach</Link>
                </li>
                <li>
                  <Link href="/#faq">Questions</Link>
                </li>
              </ul>
            </div>

            <div className="span-2 footer__col">
              <h3>Contact</h3>
              <ul>
                <li>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__legal">
            <span>&copy; {new Date().getFullYear()} {siteConfig.name}</span>
            <span style={{ display: "inline-flex", gap: "16px", flexWrap: "wrap" }}>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms of Service</Link>
            </span>
            <span className="credits">
              Product names and logos are trademarks of their owners.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
