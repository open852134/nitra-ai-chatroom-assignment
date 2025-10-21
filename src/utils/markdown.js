import MarkdownIt from "markdown-it";

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  breaks: true,
});

md.renderer.rules.link_open = function (tokens, idx, options, env, renderer) {
  const token = tokens[idx];
  const hrefIndex = token.attrIndex("href");
  if (hrefIndex >= 0) {
    const href = token.attrs[hrefIndex][1];
    if (href.startsWith("http")) {
      token.attrPush(["target", "_blank"]);
      token.attrPush(["rel", "noopener noreferrer"]);
    }
  }
  return renderer.renderToken(tokens, idx, options);
};

export function renderMarkdown(markdownText) {
  if (!markdownText) return "";
  try {
    return md.render(markdownText);
  } catch (err) {
    console.error("Markdown rendering error:", err);
    return markdownText;
  }
}


