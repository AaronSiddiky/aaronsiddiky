import type { Metadata } from "next";
import JsonLd from "../components/JsonLd";
import { aboutProfilePageJsonLd } from "@/lib/person";

export const metadata: Metadata = {
  title: "About Aaron Siddiky — Entrepreneur & Computer Scientist",
  description:
    "Aaron Siddiky is an American entrepreneur, computer scientist, and investor. Co-Founder & CEO of Anticipate and Tech Investments Analyst at New Enterprise Associates (NEA). Full-ride scholarship recipient and 2024 Carl M. Brukenfeld Named Scholar at Columbia University.",
  alternates: {
    canonical: "/about",
  },
};

export default function About() {
  return (
    <main className="min-h-screen bg-white font-serif">
      <JsonLd data={aboutProfilePageJsonLd} />
      <section className="px-8 md:px-16 lg:px-24 py-16">
        <article className="w-full max-w-5xl mx-auto">
          <h1 className="text-lg font-normal text-black uppercase tracking-wider border-b-2 border-black pb-2 inline-block mb-8">
            About
          </h1>
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <img
                src="/about.jpg"
                alt="Aaron Siddiky in a suit in front of Butler Library at Columbia University"
                className="w-full rounded-2xl object-cover"
              />
            </div>
            <div className="w-full md:w-2/3 text-lg leading-relaxed space-y-4 text-black">
              <p>
                Aaron Siddiky is an American entrepreneur, computer scientist,
                and investor who is currently the Co-Founder and CEO of
                Anticipate, and a Tech Investments Analyst at the venture
                capital fund New Enterprise Associates. He is a full-ride
                scholarship recipient, and a 2024 Carl M. Brukenfeld Class of
                1927 Memorial Named Scholar at Columbia University.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm pt-4">
                <div>
                  <span className="text-gray-600">born</span>
                  <p>july 11, 2006</p>
                </div>
                <div>
                  <span className="text-gray-600">location</span>
                  <p>washington d.c.</p>
                </div>
                <div>
                  <span className="text-gray-600">nationality</span>
                  <p>american</p>
                </div>
                <div>
                  <span className="text-gray-600">education</span>
                  <p>columbia university</p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
