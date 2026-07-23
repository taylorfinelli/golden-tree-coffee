/**
 * All site copy lives here so the crew can edit words without touching layout.
 *
 * PLACEHOLDER: everything marked `TODO` is drafted from the branding docs and
 * should be replaced once the real About Us / timeline text comes back from the
 * cafe crew. Drink data comes from Sanity, not this file.
 */

export const brand = {
  name: "Golden Tree",
  suffix: "Coffee",
  tagline: "Vietnamese coffee, poured slow.",
  // Booking + socials — TODO: swap for the real handles/inbox
  email: "hello@goldentree.coffee",
  instagram: "https://instagram.com/goldentreecafe.lv",
  instagramHandle: "@goldentreecafe.lv",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
] as const;

export const hero = {
  eyebrow: "Vietnamese Coffee Pop-Up",
  headline: ["A place to", "sit a while."],
  body: "Strong phin-brewed cà phê, homemade syrups, and matcha we'd order ourselves. We set up, we pour, and we stay a while — you should too.",
  primaryCta: { label: "See the Menu", href: "/menu" },
  secondaryCta: { label: "Book Us", href: "#find-us" },
} as const;

export const differences = [
  {
    title: "Brewed the long way",
    body: "Every cup runs through a phin. No shortcuts, no pre-batched compromise — just dense, slow-dripped Vietnamese coffee the way it's meant to taste.",
  },
  {
    title: "Syrups made by hand",
    body: "Pandan, coconut, salted cream. We cook our own syrups so we know exactly what's in your drink, and we tune them until we'd order it ourselves.",
  },
  {
    title: "A third space, wherever we land",
    body: "Coffee in Vietnam is a deliberate pause — a chance to gossip, work, or watch the world go by. We bring that table with us to every pop-up.",
  },
] as const;

export const quote = {
  text: "Coffee is not just consumed here; it's experienced. A deliberate pause, a social event, a reason to pull up a low stool and stay.",
  // TODO: attribute to a real crew member once the mission statement is final
  attribution: "On Vietnamese cafe culture",
} as const;

export const findUs = {
  eyebrow: "Find Us / Book Us",
  heading: "We travel light and set up fast.",
  body: "We pop up around town most weekends, and we cater private events, markets, and office mornings. Tell us the date and how many people are thirsty.",
  // TODO: replace with the real upcoming pop-up schedule
  upcoming: [
    { date: "TBA", name: "Next pop-up", location: "Follow along on Instagram" },
  ],
  cta: { label: "Email us about an event", href: `mailto:hello@goldentree.coffee` },
} as const;

export const about = {
  eyebrow: "Our Story",
  heading: "Named for a tree that gathers people.",
  // TODO: crew to replace with the real About Us paragraphs
  body: [
    "Golden Tree started with two pictures in our heads. The first came from fantasy books read too late at night — the great tree at the center of a world, the one that gives life and pulls a whole community into its shade. The second came from home: the gold trees of Chinese and Vietnamese tradition, standing for prosperity, longevity, and good fortune.",
    "We put those together and got a name for the thing we actually wanted to build — not just a drink, but a place. Somewhere you can leave your mark, meet a friend, get an hour of work done, or just sit with a phin and let it drip.",
    "So we make the coffee we'd want to drink. Strong, honest, a little sweet. We're loud, we're still figuring parts of it out, and we'd rather you enjoy the drink than we squeeze the margin.",
  ],
} as const;

/** TODO: real dates, real milestones, real photos from the crew. */
export const timeline = [
  {
    period: "The beginning",
    title: "Four of us behind a counter",
    body: "We met working phin bar shifts, watching the same regulars start their day with us. The idea for our own thing started there.",
  },
  {
    period: "First pour",
    title: "The first pop-up",
    body: "One folding table, a stack of phins, and a menu we'd rewritten a dozen times. We sold out early and stayed to talk to everyone who came.",
  },
  {
    period: "Finding the recipe",
    title: "Syrups, batching, and a lot of tasting",
    body: "We started cooking our own syrups and worked out how to batch Vietnamese coffee without losing what makes it good.",
  },
  {
    period: "Now",
    title: "A new look, a growing menu",
    body: "New branding, a proper menu, and pop-ups booked around the city. The goal hasn't changed: build the room we want to sit in.",
  },
  {
    period: "Next",
    title: "A place of our own",
    body: "A permanent third space — photo walls, notes on the wall, holiday dress-up days, the whole thing.",
  },
] as const;

export const newsletter = {
  heading: "Know where we'll be next.",
  body: "Pop-up dates, new drinks, and the occasional recipe. No more than once or twice a month.",
  cta: "Sign up",
} as const;
