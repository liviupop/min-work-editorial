const gazetteDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const issueDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

export function formatGazetteDate(date) {
  return gazetteDateFormatter.format(new Date(date));
}

export function formatIssueDate(date) {
  return issueDateFormatter.format(new Date(date));
}

export function getReadingTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}

export function getExcerpt(markdown, maxWords = 26) {
  const plainText = markdown
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/!\[[^\]]*]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/[*_>`~-]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  const words = plainText.split(" ");

  if (words.length <= maxWords) {
    return plainText;
  }

  return `${words.slice(0, maxWords).join(" ")}...`;
}
