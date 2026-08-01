import type { ReactNode } from "react";

import { CallLink } from "./components/call-link";
import { ArrowIcon } from "./components/icons";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { business } from "./data/business";
import { improvementServices, reviews, roofingServices, workMedia } from "./data/content";
import type { WorkMedia } from "./data/content";
import { assetPath, routeFromLocation, withBasePath } from "./lib/paths";

type AppProps = {
  path?: string;
};

function RuleLabel({ children, number }: { children: ReactNode; number?: string }) {
  return (
    <div className="rule-label">
      <span>{children}</span>
      {number ? <span>{number}</span> : null}
    </div>
  );
}

function MediaFigure({ media, className = "", eager = false }: { media: WorkMedia; className?: string; eager?: boolean }) {
  return (
    <figure className={`media-figure ${className}`}>
      <div className="media-clip">
        <img
          src={assetPath(media.src)}
          alt={media.alt}
          width={media.width}
          height={media.height}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
      </div>
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}

function RatingProof() {
  return (
    <a className="rating-proof" href={withBasePath("/reviews/")} aria-label="Read Google review feedback">
      <span aria-hidden="true">★</span>
      <strong>{business.reviews.rating.toFixed(1)}</strong>
      <i>·</i>
      <span>{business.reviews.count} Google reviews</span>
    </a>
  );
}

function ServiceRows() {
  return (
    <div className="service-rows">
      {roofingServices.map((service) => (
        <article className="service-row reveal" key={service.name}>
          <span>{service.number}</span>
          <h3>{service.name}</h3>
          <p>{service.copy}</p>
          <ArrowIcon />
        </article>
      ))}
    </div>
  );
}

function ClosingCall() {
  return (
    <section className="closing-call rule-grid">
      <RuleLabel>Contact</RuleLabel>
      <div className="closing-call__content reveal">
        <h2>Start with a call.</h2>
        <p>
          Tell us about the work you are considering in {business.serviceArea}. We’ll start with a direct conversation.
        </p>
        <CallLink />
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <main>
        <section className="home-hero rule-grid">
          <div className="hero-copy">
            <h1>Protection,<br />restored.</h1>
            <p>
              Roofing-first construction and exterior improvements for {business.serviceArea}.
            </p>
            <CallLink />
            <RatingProof />
          </div>
          <MediaFigure media={workMedia[0]} className="hero-media" eager />
          <a className="hero-next" href="#roofing-first">
            <span>Roofing</span>
            <ArrowIcon />
          </a>
        </section>

        <section className="roofing-first section-shell" id="roofing-first">
          <RuleLabel number="01">Roofing</RuleLabel>
          <div className="section-intro reveal">
            <h2>Roofing comes first.</h2>
            <p>
              Start with the roof, understand the work, and see the details that shape a finished exterior.
            </p>
          </div>
          <ServiceRows />
          <div className="roofing-media-grid">
            <MediaFigure media={workMedia[1]} className="roofing-media-grid__wide reveal" />
            <MediaFigure media={workMedia[2]} className="reveal" />
            <MediaFigure
              media={{
                src: "media/facebook/many-roof-penetration.jpg",
                alt: "Close view of roofing fitted around a roof penetration",
                caption: "Roof detail",
                width: 720,
                height: 960,
              }}
              className="reveal"
            />
          </div>
          <a className="text-link" href={withBasePath("/roofing/")}>
            Explore roofing <ArrowIcon />
          </a>
        </section>

        <section className="work-preview section-shell section-shell--light">
          <RuleLabel number="02">Selected work</RuleLabel>
          <div className="section-intro section-intro--row reveal">
            <h2>Work,<br />documented.</h2>
            <p>Actual company-published project photography, shown without invented project stories.</p>
          </div>
          <div className="work-strip">
            {workMedia.slice(0, 5).map((media, index) => (
              <MediaFigure key={media.src} media={media} className={index % 2 ? "work-strip__offset reveal" : "reveal"} />
            ))}
          </div>
          <a className="text-link text-link--dark" href={withBasePath("/work/")}>
            View our work <ArrowIcon />
          </a>
        </section>

        <section className="review-feature section-shell">
          <RuleLabel number="03">Customer feedback</RuleLabel>
          <blockquote className="feature-quote reveal">
            <span aria-hidden="true">“</span>
            <p>Professional, reliable, honest.</p>
            <footer>
              <strong>Martha Banks</strong>
              <span>Google review</span>
            </footer>
          </blockquote>
          <a className="text-link" href={withBasePath("/reviews/")}>
            Read the reviews <ArrowIcon />
          </a>
        </section>

        <ClosingCall />
      </main>
    </>
  );
}

function RoofingPage() {
  return (
    <main>
      <section className="route-hero route-hero--roofing rule-grid">
        <div className="route-hero__copy">
          <RuleLabel>Roofing</RuleLabel>
          <h1>Roofing, without<br />the guesswork.</h1>
          <p>Repair, replacement, roofing materials, and roofline details begin with a clear conversation about the work.</p>
          <CallLink />
        </div>
        <MediaFigure media={workMedia[1]} className="route-hero__media" eager />
      </section>

      <section className="service-detail section-shell section-shell--light">
        <RuleLabel number="01">Roofing services</RuleLabel>
        <div className="section-intro section-intro--row reveal">
          <h2>The details<br />matter.</h2>
          <p>From the visible roofing surface to vents, penetrations, gutters, and soffit, the system is considered as a whole.</p>
        </div>
        <ServiceRows />
      </section>

      <section className="detail-gallery section-shell">
        <RuleLabel number="02">Roof details</RuleLabel>
        <div className="detail-gallery__grid">
          <MediaFigure media={workMedia[2]} className="reveal" />
          <MediaFigure
            media={{
              src: "media/facebook/many-roof-penetration.jpg",
              alt: "Close view of roofing fitted around a roof penetration",
              caption: "Roof detail",
              width: 720,
              height: 960,
            }}
            className="detail-gallery__tall reveal"
          />
          <div className="detail-note reveal">
            <span>Start here</span>
            <h2>Talk through the roof.</h2>
            <p>Call to describe what you are seeing and the work you are considering.</p>
            <CallLink compact />
          </div>
        </div>
      </section>
      <ClosingCall />
    </main>
  );
}

function ImprovementsPage() {
  const sidingMedia = {
    src: "media/facebook/many-siding-window.jpg",
    alt: "Close view of siding and trim around a residential window",
    caption: "Siding detail",
    width: 443,
    height: 590,
  } as const;

  return (
    <main>
      <section className="route-hero route-hero--improvements rule-grid">
        <div className="route-hero__copy">
          <RuleLabel>Improvements</RuleLabel>
          <h1>The work around<br />the roof matters, too.</h1>
          <p>Siding, decks, patios, fencing, concrete, and interior renovation from one construction team.</p>
          <CallLink />
        </div>
        <MediaFigure media={workMedia[3]} className="route-hero__media" eager />
      </section>

      <section className="improvement-index section-shell section-shell--light">
        <RuleLabel number="01">Construction services</RuleLabel>
        <div className="improvement-index__grid">
          <div className="improvement-list">
            {improvementServices.map((service, index) => (
              <div className="reveal" key={service}>
                <span>0{index + 1}</span>
                <h2>{service}</h2>
              </div>
            ))}
          </div>
          <MediaFigure media={sidingMedia} className="improvement-index__media reveal" />
        </div>
      </section>

      <section className="interior-band section-shell">
        <RuleLabel number="02">Interior renovation</RuleLabel>
        <div className="section-intro section-intro--row reveal">
          <h2>Inside,<br />finished well.</h2>
          <p>Company-published views of completed interior work, presented as documentary examples.</p>
        </div>
        <div className="interior-grid">
          {workMedia.slice(5, 8).map((media) => <MediaFigure key={media.src} media={media} className="reveal" />)}
        </div>
      </section>
      <ClosingCall />
    </main>
  );
}

function WorkPage() {
  return (
    <main>
      <section className="editorial-hero section-shell">
        <RuleLabel>Our work</RuleLabel>
        <h1>Work,<br />documented.</h1>
        <p>Actual photos published by Many Construction And Improvements, organized by visible work only.</p>
      </section>
      <section className="full-gallery section-shell section-shell--light" aria-label="Project photography">
        {workMedia.map((media, index) => (
          <MediaFigure
            key={media.src}
            media={media}
            className={`full-gallery__item full-gallery__item--${(index % 4) + 1} reveal`}
            eager={index < 2}
          />
        ))}
      </section>
      <ClosingCall />
    </main>
  );
}

function ReviewsPage() {
  return (
    <main>
      <section className="editorial-hero editorial-hero--reviews section-shell">
        <RuleLabel>Reviews</RuleLabel>
        <RatingProof />
        <h1>Professional,<br />reliable, honest.</h1>
        <p>Selected customer feedback supplied for this site. Excerpts are attributed and the rating is a supplied snapshot.</p>
      </section>
      <section className="reviews-list section-shell section-shell--light">
        {reviews.map((review, index) => (
          <blockquote className="review-card reveal" key={review.name}>
            <span className="review-card__number">0{index + 1}</span>
            <div aria-label="5 out of 5 stars" className="review-stars">★★★★★</div>
            <p>“{review.quote}”</p>
            <footer>
              <strong>{review.name}</strong>
              <span>Google review</span>
            </footer>
          </blockquote>
        ))}
      </section>
      <ClosingCall />
    </main>
  );
}

function ContactPage() {
  return (
    <main>
      <section className="contact-hero rule-grid">
        <div className="contact-hero__content">
          <RuleLabel>Contact</RuleLabel>
          <h1>Start with<br />a call.</h1>
          <p>Roofing and construction conversations for {business.serviceArea}.</p>
          <CallLink />
          <p className="phone-note">Phone calls only.</p>

          <div className="contact-facts">
            <div>
              <span>Location</span>
              <strong>{business.location}</strong>
            </div>
            <div>
              <span>Service area</span>
              <strong>{business.serviceArea}</strong>
            </div>
          </div>
        </div>
        <MediaFigure
          media={{
            src: "media/facebook/many-house-side.jpg",
            alt: "Side view of a finished residential exterior",
            caption: "Exterior improvements",
            width: 720,
            height: 960,
          }}
          className="contact-hero__media"
          eager
        />
      </section>
      <section className="hours section-shell section-shell--light">
        <RuleLabel>Business hours</RuleLabel>
        <div className="hours__content">
          <h2>When to call.</h2>
          <dl>
            {business.hours.map(([day, hours]) => (
              <div key={day}>
                <dt>{day}</dt>
                <dd>{hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="not-found section-shell">
      <RuleLabel>404</RuleLabel>
      <h1>Page not found.</h1>
      <p>The page you requested is not part of this site.</p>
      <div className="not-found__links">
        <a className="text-link" href={withBasePath("/")}>Return home <ArrowIcon /></a>
        <CallLink compact />
      </div>
    </main>
  );
}

const routePages: Record<string, () => ReactNode> = {
  "/": HomePage,
  "/roofing/": RoofingPage,
  "/improvements/": ImprovementsPage,
  "/work/": WorkPage,
  "/reviews/": ReviewsPage,
  "/contact/": ContactPage,
};

export function App({ path = "/" }: AppProps) {
  const currentPath = routeFromLocation(path);
  const Page = routePages[currentPath] ?? NotFoundPage;

  return (
    <div className="app-shell" data-app-shell>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader currentPath={currentPath} />
      <div id="main-content" tabIndex={-1}>
        <Page />
      </div>
      <SiteFooter />
      <CallLink compact className="mobile-call" />
    </div>
  );
}
