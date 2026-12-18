// Structured data for search engines and assistants, rendered on the server so crawlers that run no script read it.
// `<` is escaped so no text can close the script tag. A list goes out as one script for each item: some readers
// (browser extensions among them) take the top level to be a single object and fail on an array.
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, k) => (
        <script key={k} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
}
