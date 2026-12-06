export function ValidateFeed() {
  const onAdd = async (url: string) => {
    const res = await fetch(`/api/rss?url=${encodeURIComponent(url)}`);
    if (!res.ok) return "";

    const text = await res.text();
    const doc = new DOMParser().parseFromString(text, "text/xml");
   
    // XML
    if (doc.querySelector("parsererror")) return "";
    //feed  ?(RSS / Atom / RDF)
    if (!doc.querySelector("rss, feed, RDF")) return "";
   
    return url;
  };

  return { onAdd };
}
