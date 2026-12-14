/**
 * Checks the shared Person JSON-LD, and optionally the HTML Next renders.
 *
 *   node --experimental-strip-types scripts/validate-jsonld.mts
 *   node --experimental-strip-types scripts/validate-jsonld.mts http://127.0.0.1:3000
 */
import assert from "node:assert/strict";
import {
  aboutProfilePageJsonLd,
  person,
  personId,
  personJsonLd,
  serializeJsonLd,
  websiteJsonLd,
} from "../src/lib/person.ts";

const WIKIDATA = "https://www.wikidata.org/wiki/Q139723057";

function assertPerson(node: Record<string, unknown>, label: string) {
  assert.equal(node["@type"], "Person", `${label} @type`);
  assert.equal(node["@id"], personId, `${label} @id`);
  assert.equal(node.name, "Aaron Siddiky", `${label} primary name`);
  assert.equal(node.givenName, "Aaron", `${label} givenName`);
  assert.equal(node.additionalName, "Ahmed", `${label} additionalName`);
  assert.equal(node.familyName, "Siddiky", `${label} familyName`);
  assert.equal(
    node.alternateName,
    "Aaron Ahmed Siddiky",
    `${label} alternateName`,
  );

  const sameAs = node.sameAs;
  assert.ok(Array.isArray(sameAs), `${label} sameAs`);
  for (const url of sameAs) {
    assert.equal(typeof url, "string", `${label} sameAs entry`);
    assert.ok(URL.canParse(url), `${label} sameAs URL ${url}`);
    assert.ok(
      !url.includes("kgmid") && !url.includes("google.com/search"),
      `${label} sameAs must not use a Knowledge Graph search URL`,
    );
  }
  assert.ok(sameAs.includes(WIKIDATA), `${label} Wikidata sameAs`);
  assert.equal(
    sameAs.some((url) => /instagram\.com/i.test(url)),
    false,
    `${label} must not invent an Instagram URL`,
  );
}

function assertRoundTrip(data: object, label: string) {
  const serialized = serializeJsonLd(data);
  assert.equal(typeof serialized, "string", `${label} serializes`);
  assert.ok(!serialized.includes("</"), `${label} cannot close a script tag`);
  const parsed = JSON.parse(serialized) as Record<string, unknown>;
  assert.equal(parsed["@context"], "https://schema.org", `${label} @context`);
  return parsed;
}

const homePerson = assertRoundTrip(personJsonLd, "personJsonLd");
assertPerson(homePerson, "personJsonLd");

const website = assertRoundTrip(websiteJsonLd, "websiteJsonLd");
assert.equal(website["@type"], "WebSite");
assert.deepEqual(website.publisher, { "@id": personId });

const profile = assertRoundTrip(aboutProfilePageJsonLd, "aboutProfilePageJsonLd");
assert.equal(profile["@type"], "ProfilePage");
assert.equal(profile["@id"], "https://www.aaronsiddiky.com/about");
assert.equal(profile.url, "https://www.aaronsiddiky.com/about");
assert.ok(profile.mainEntity && typeof profile.mainEntity === "object");
assertPerson(profile.mainEntity as Record<string, unknown>, "ProfilePage.mainEntity");

const { "@context": _context, ...homePersonFields } = homePerson;
assert.deepEqual(
  profile.mainEntity,
  homePersonFields,
  "about mainEntity matches the homepage Person",
);
assert.deepEqual(homePersonFields, person);

function extractJsonLd(html: string): unknown[] {
  const blocks: unknown[] = [];
  const pattern =
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(pattern)) {
    blocks.push(JSON.parse(match[1]));
  }
  assert.ok(blocks.length > 0, "page rendered at least one JSON-LD script");
  return blocks;
}

/** Visible markup only. Script payloads, including JSON-LD, are removed first. */
function visibleText(html: string): string {
  return html.replace(/<script[\s\S]*?<\/script>/gi, "");
}

function assertMiddleNameIsStructuredDataOnly(html: string, label: string) {
  const visible = visibleText(html);
  assert.equal(
    visible.includes("Ahmed"),
    false,
    `${label} visible text must not include the middle name`,
  );
  assert.ok(
    html.includes("Ahmed"),
    `${label} JSON-LD must still include the middle name`,
  );
}

async function assertRendered(baseUrl: string) {
  const root = baseUrl.replace(/\/$/, "");

  const homeResponse = await fetch(`${root}/`);
  assert.equal(homeResponse.status, 200, "homepage status");
  const homeHtml = await homeResponse.text();
  const homeBlocks = extractJsonLd(homeHtml);
  assert.deepEqual(homeBlocks[0], JSON.parse(serializeJsonLd(personJsonLd)));
  assert.deepEqual(homeBlocks[1], JSON.parse(serializeJsonLd(websiteJsonLd)));
  assertMiddleNameIsStructuredDataOnly(homeHtml, "homepage");

  const aboutResponse = await fetch(`${root}/about`);
  assert.equal(aboutResponse.status, 200, "about status");
  const aboutHtml = await aboutResponse.text();
  const aboutBlocks = extractJsonLd(aboutHtml);
  assert.equal(aboutBlocks.length, 1, "about page has a single JSON-LD script");
  assert.deepEqual(
    aboutBlocks[0],
    JSON.parse(serializeJsonLd(aboutProfilePageJsonLd)),
  );
  assertMiddleNameIsStructuredDataOnly(aboutHtml, "about page");

  console.log(`Rendered JSON-LD matches the shared source at ${root}`);
}

const baseUrl = process.argv[2];
if (baseUrl) {
  await assertRendered(baseUrl);
}

console.log("JSON-LD is valid JSON and the Person fields match on every page.");
