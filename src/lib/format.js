const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const longDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

export function formatShortDate(date) {
  return shortDateFormatter.format(new Date(date));
}

export function formatLongDate(date) {
  return longDateFormatter.format(new Date(date));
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
