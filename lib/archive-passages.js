import { parseFragment, serialize } from "parse5";
import { markdownToHtml } from "./markdown";

const passageTags = new Set(["p", "li", "h1", "h2", "h3", "h4", "h5", "h6"]);

function textContent(node) {
  if (node.nodeName === "#text") return node.value;
  if (node.tagName === "br") return " ";
  return (node.childNodes || []).map(textContent).join("");
}

export function renderArchiveEssay(content) {
  // Use the HTML tree readers see, including lists in recovered Markdown.
  const document = parseFragment(markdownToHtml(content));
  const passages = [];

  function visit(node) {
    if (passageTags.has(node.tagName)) {
      const text = textContent(node).replace(/\s+/g, " ").trim();
      if (text) {
        const id = `passage-${passages.length + 1}`;
        node.attrs.push({ name: "id", value: id });
        passages.push({ id, text });
      }
    }
    node.childNodes?.forEach(visit);
  }

  visit(document);
  return { html: serialize(document), passages };
}
