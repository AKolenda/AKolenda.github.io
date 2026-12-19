// Markdown written inside a component (e.g. an image line inside <Row>) arrives wrapped in <p>. These helpers unwrap it.
const MEDIA = /<picture\b[\s\S]*?<\/picture>|<video\b[\s\S]*?<\/video>|<iframe\b[\s\S]*?<\/iframe>|<img\b[^>]*>/g;

/** Drop the <p> around paragraphs that hold nothing but pictures/videos. */
export function unwrapMedia(html: string): string {
  return html.replace(/<p>((?:\s|<br\s*\/?>)*(?:(?:<picture\b[\s\S]*?<\/picture>|<img\b[^>]*>)(?:\s|<br\s*\/?>)*)+)<\/p>/g, (_, inner: string) =>
    inner.replace(/<br\s*\/?>/g, ''),
  );
}

/** How many pictures/videos/iframes the html holds. */
export const countMedia = (html: string) => (html.match(MEDIA) ?? []).length;

/** Put every bare picture (not one already inside another component) in its own wrapper. */
export function wrapPictures(html: string, cls: string): string {
  const pictures: string[] = [];
  let out = html.replace(/<picture\b[\s\S]*?<\/picture>/g, (m) => `\u0000${pictures.push(m) - 1}\u0000`);
  out = out.replace(/<img\b[^>]*>/g, (m) => `<div class="${cls}">${m}</div>`);
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<div class="${cls}">${pictures[Number(i)]}</div>`);
}
