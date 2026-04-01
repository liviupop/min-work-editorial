import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const subscribersFile = path.resolve(__dirname, "../../data/subscribers.json");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const newsletterMessages = {
  joined: {
    tone: "success",
    text: "You are on the list. The next essay will land in your inbox.",
  },
  exists: {
    tone: "success",
    text: "You are already subscribed. Thanks for staying close to the work.",
  },
  invalid: {
    tone: "error",
    text: "Please enter a valid email address.",
  },
  error: {
    tone: "error",
    text: "Something slipped. Please try the form again in a moment.",
  },
};

export async function addSubscriber({ email, source }) {
  const normalizedEmail = String(email ?? "").trim().toLowerCase();

  if (!emailPattern.test(normalizedEmail)) {
    const error = new Error(newsletterMessages.invalid.text);
    error.statusCode = 400;
    error.newsletterState = "invalid";
    throw error;
  }

  const subscribers = await readSubscribers();
  const existingSubscriber = subscribers.find(
    (subscriber) => subscriber.email === normalizedEmail,
  );

  if (existingSubscriber) {
    return {
      newsletterState: "exists",
      message: newsletterMessages.exists.text,
      subscriber: existingSubscriber,
    };
  }

  const newSubscriber = {
    email: normalizedEmail,
    source: String(source ?? "site").trim() || "site",
    createdAt: new Date().toISOString(),
  };

  subscribers.unshift(newSubscriber);
  await writeSubscribers(subscribers);

  return {
    newsletterState: "joined",
    message: newsletterMessages.joined.text,
    subscriber: newSubscriber,
  };
}

export function getNewsletterMessage(state) {
  return newsletterMessages[state] ?? null;
}

async function readSubscribers() {
  try {
    const raw = await fs.readFile(subscribersFile, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeSubscribers(subscribers) {
  await fs.mkdir(path.dirname(subscribersFile), { recursive: true });
  await fs.writeFile(subscribersFile, `${JSON.stringify(subscribers, null, 2)}\n`);
}
