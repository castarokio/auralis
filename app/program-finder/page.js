import { Finder } from "@/components/Finder";

export const metadata = {
  title: "Program Finder",
  description: "Find matching study abroad, tourism and travel services."
};

export default function ProgramFinderPage() {
  return (
    <section className="section page-top">
      <div className="container narrow center-head">
        <p className="eyebrow">Smart matching</p>
        <h1>Choose fewer options, get a clearer next step.</h1>
        <p>
          Visitors answer practical filters and receive 2-3 matching offers
          instead of browsing a confusing catalog.
        </p>
      </div>
      <div className="container">
        <Finder />
      </div>
    </section>
  );
}
