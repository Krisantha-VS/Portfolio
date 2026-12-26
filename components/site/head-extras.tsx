/** JSON-LD block. Content is our own static data, serialised with "<" escaped. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const rules = {
  prefetch: [{ where: { href_matches: "/work/*" }, eagerness: "moderate" }],
};

/** Speculation Rules: prefetch case-study pages on hover/intent (ignored where unsupported). */
export function SpeculationRules() {
  return <script type="speculationrules" dangerouslySetInnerHTML={{ __html: JSON.stringify(rules) }} />;
}
