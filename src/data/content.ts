export const roofingServices = [
  {
    number: "01",
    name: "Roof repair",
    copy: "Focused repairs for roofing damage, penetrations, and problem areas.",
  },
  {
    number: "02",
    name: "Roof replacement",
    copy: "Complete residential roof replacement with a clear project conversation first.",
  },
  {
    number: "03",
    name: "Shingle & metal",
    copy: "Shingle and metal roofing work shaped to the home and the project scope.",
  },
  {
    number: "04",
    name: "Gutters & soffit",
    copy: "Roofline details that help finish and protect the exterior system.",
  },
] as const;

export const improvementServices = [
  "Siding",
  "Decks & patios",
  "Fencing & concrete",
  "Interior renovation",
] as const;

// Source: docs/content-sources/google-reviews-2026-08-01.md. Excerpts are
// punctuation-normalized, omit relative dates, and remain customer statements.
export const reviews = [
  {
    name: "Martha Banks",
    quote:
      "I highly recommend Many for any roofing work. He was professional, reliable, honest, and completed the job in a timely manner. The quality of the work was great, and he made sure everything was done properly from start to finish.",
  },
  {
    name: "Rick Wing",
    quote:
      "Many team is very polite and professional. They use high quality materials and did everything that they said they were going to do. I would highly recommend anyone who needs their roofing done to reach out to them!",
  },
  {
    name: "Marina Orama",
    quote:
      "Many was able to thoroughly explain what work needed to be done and why. The project was finished within the agreed-upon time frame and budget, with excellent communication throughout the process.",
  },
  {
    name: "Craig Nadel",
    quote:
      "Very happy with the work that was done to replace my roof and gutters. The soffit work that was done was the real star of the show. The level of detail was quite impressive.",
  },
  {
    name: "Adam Gellman",
    quote:
      "Many did an excellent job on the exterior remodel of my home. His workmanship is excellent and we are very happy with how everything turned out.",
  },
  {
    name: "Danielle S",
    quote:
      "Many and his crew worked very efficiently and provided a superb service. Very easy to work with and satisfied with the results.",
  },
] as const;

export type WorkMedia = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const workMedia = [
  {
    src: "media/facebook/many-house-front-cropped.jpg",
    alt: "Front exterior of a two-story home with dark siding and white trim",
    caption: "Exterior construction",
    width: 1536,
    height: 1400,
  },
  {
    src: "media/facebook/many-roof-underlayment.jpg",
    alt: "Roof installation in progress with underlayment visible",
    caption: "Roofing in progress",
    width: 720,
    height: 960,
  },
  {
    src: "media/facebook/many-roof-vent.jpg",
    alt: "Close view of roof shingles and a fitted roof vent",
    caption: "Roof detail",
    width: 720,
    height: 960,
  },
  {
    src: "media/facebook/many-siding-side.jpg",
    alt: "Side exterior of a home finished with light siding",
    caption: "Siding",
    width: 443,
    height: 590,
  },
  {
    src: "media/facebook/many-house-side.jpg",
    alt: "Side view of a finished residential exterior",
    caption: "Exterior improvements",
    width: 720,
    height: 960,
  },
  {
    src: "media/facebook/many-kitchen.jpg",
    alt: "Renovated kitchen with white cabinetry and a center island",
    caption: "Interior renovation",
    width: 443,
    height: 590,
  },
  {
    src: "media/facebook/many-hardwood-room.jpg",
    alt: "Interior room with finished hardwood flooring",
    caption: "Interior renovation",
    width: 443,
    height: 590,
  },
  {
    src: "media/facebook/many-finish-trim.jpg",
    alt: "Close view of interior finish carpentry and trim",
    caption: "Interior detail",
    width: 443,
    height: 590,
  },
] as const satisfies readonly WorkMedia[];
