/**
 * Canonical schema.org Person for Aaron Siddiky.
 * Home and about both emit this object (about nests it under ProfilePage)
 * so the @id, name, and sameAs links cannot drift apart.
 */

const SITE_URL = "https://www.aaronsiddiky.com";

export const personId = `${SITE_URL}/#person`;

/**
 * sameAs lists stable pages that identify this person: social profiles and
 * Wikidata. A Google Knowledge Graph search URL (kgmid) is omitted on purpose.
 * Those IDs can change, and schema.org sameAs expects a reference page such as
 * a Wikidata entry, not a search-results URL.
 *
 * Instagram is not linked anywhere else in this repo, so it is not included.
 */
export const person = {
  "@type": "Person",
  "@id": personId,
  name: "Aaron Siddiky",
  givenName: "Aaron",
  additionalName: "Ahmed",
  familyName: "Siddiky",
  alternateName: "Aaron Ahmed Siddiky",
  url: SITE_URL,
  image: {
    "@type": "ImageObject",
    url: `${SITE_URL}/siddikypic.png`,
    width: 800,
    height: 800,
    caption: "Aaron Siddiky",
  },
  description:
    "American entrepreneur, computer scientist, and investor. Co-Founder and CEO of Anticipate. Tech Investments Analyst at New Enterprise Associates (NEA). Computer Science student at Columbia University.",
  jobTitle: "Co-Founder & CEO",
  birthDate: "2006-07-11",
  nationality: {
    "@type": "Country",
    name: "United States",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": SITE_URL,
  },
  worksFor: [
    {
      "@type": "Organization",
      name: "Anticipate",
      url: "https://www.useanticipate.com",
      description:
        "Consumer AI start-up building general user models to make AI that helps without you needing to ask for it",
      founder: {
        "@id": personId,
      },
    },
    {
      "@type": "Organization",
      name: "New Enterprise Associates",
      alternateName: "NEA",
      url: "https://www.nea.com",
      description: "Venture capital firm",
    },
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Columbia University",
    url: "https://www.columbia.edu",
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Computer Science",
    "Entrepreneurship",
    "Venture Capital",
    "Consumer AI",
    "Software Engineering",
  ],
  award: [
    "2024 Carl M. Brukenfeld Class of 1927 Memorial Named Scholar at Columbia University",
    "Full-ride Scholarship Recipient",
    "2024 Columbia Engineering Fast Pitch — 3rd Place",
  ],
  sameAs: [
    "https://www.linkedin.com/in/AaronSiddiky",
    "https://github.com/AaronSiddiky",
    "https://x.com/AaronSiddiky",
    "https://twitter.com/AaronSiddiky",
    "https://www.wikidata.org/wiki/Q139723057",
  ],
  subjectOf: [
    {
      "@type": "NewsArticle",
      headline: "Behind the Business: AxaBlock",
      url: "https://www.kare11.com/article/money/business/behind-the-business/cant-stop-scrolling-minnesota-high-school-seniors-want-to-help/89-1bce2dfb-6a5c-49ce-a244-6ff6ab036fc2",
      publisher: {
        "@type": "NewsMediaOrganization",
        name: "KARE 11",
      },
    },
  ],
};

export const personJsonLd = {
  "@context": "https://schema.org",
  ...person,
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Aaron Siddiky",
  description:
    "Official website of Aaron Siddiky — entrepreneur, computer scientist, and investor.",
  publisher: {
    "@id": personId,
  },
};

/** About page, per Google's profile-page structured data. */
export const aboutProfilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/about`,
  url: `${SITE_URL}/about`,
  name: "About Aaron Siddiky",
  isPartOf: {
    "@id": `${SITE_URL}/#website`,
  },
  mainEntity: person,
};

/** JSON-LD safe to embed in HTML. Escapes "<" so the payload cannot close the script tag. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
