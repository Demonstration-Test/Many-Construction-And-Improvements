import { business } from "../data/business";
import { withBasePath } from "../lib/paths";
import { CallLink } from "./call-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-wordmark">Many Construction And Improvements</p>
        <p>{business.location}</p>
        <p>{business.serviceArea}</p>
      </div>
      <CallLink />
      <div className="footer-links" aria-label="Footer navigation">
        <a href={withBasePath("/roofing/")}>Roofing</a>
        <a href={withBasePath("/improvements/")}>Improvements</a>
        <a href={withBasePath("/work/")}>Our Work</a>
        <a href={withBasePath("/reviews/")}>Reviews</a>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Many Construction And Improvements</p>
    </footer>
  );
}

