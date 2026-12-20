// Single source for the navbar mega menu, the mobile menu and the home overview.
// When you build the services pages later, route /services and /services/:slug,
// and give each item an element with id = slugify(label) so the #links land.
import { Monitor, Globe, Landmark, Store, Megaphone, Shirt, Sparkles } from "lucide-react";
import { site } from "../lib/site";

export const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const servicePath = (s) => `/services/${s.slug}`;
export const itemPath = (s, label) => `/services/${s.slug}#${slugify(label)}`;

export const services = [
  {
    slug: "it", anchor: "it-services", icon: Monitor, title: "IT services",
    blurb: "Windows, Linux, Office and everyday software, installed and fixed.",
    items: ["Windows installation and upgrades", "Linux installation and upgrades", "Microsoft Office", "Antivirus and drivers", "Computer repair"],
  },
  {
    slug: "websites", anchor: "websites", icon: Globe, title: "Websites",
    blurb: "Business, school, portfolio and online shop websites.",
    items: ["Business website", "School or college website", "Portfolio website", "Online shop"],
  },
  {
    slug: "government", anchor: "government", icon: Landmark, title: "Government services",
    blurb: "Help to apply, register and fix problems on the portals.",
    items: ["eCitizen", "KRA iTax", "HELB", "SHA", "NSSF", "KUCCPS", "Business registration"],
  },
  {
    slug: "systems", anchor: "business-systems", icon: Store, title: "Business systems",
    blurb: "POS and ERP for sales, stock, staff and records.",
    items: ["POS", "ERP"],
  },
  {
    slug: "ads", anchor: "ads", icon: Megaphone, title: "Ads",
    blurb: "Meta, TikTok and Google ads that bring you clients.",
    items: ["Meta ads", "TikTok ads", "Google ads and analytics"],
  },
  {
    slug: "printing", anchor: "printing", icon: Shirt, title: "Printing",
    blurb: "T-shirts, hoodies, caps, mugs and bags with your brand.",
    badge: site.printing.comingSoon ? "Soon" : null,
    items: ["T-shirt printing", "Hoodie printing", "Cap printing", "Mug printing", "Bag printing"],
  },
  {
    slug: "ai", anchor: "ai", icon: Sparkles, title: "AI and automation",
    blurb: "Custom AI assistants and tools connected to your business apps.",
    badge: "New",
    items: ["AI assistants", "Automation"],
  },
];

const by = (slug) => services.find((s) => s.slug === slug);

// [service slug, exact item label, optional shorter label]
export const shortcuts = [
  { title: "Fix and install", links: [
    ["it", "Windows installation and upgrades", "Windows installation"],
    ["it", "Linux installation and upgrades", "Linux installation"],
    ["it", "Microsoft Office"],
    ["it", "Computer repair"],
  ]},
  { title: "Get online", links: [
    ["websites", "Business website"],
    ["websites", "Online shop"],
    ["ads", "Meta ads"],
    ["ads", "TikTok ads"],
    ["ads", "Google ads and analytics", "Google ads"],
  ]},
  { title: "Paperwork, systems, print", links: [
    ["government", "eCitizen"],
    ["government", "KRA iTax"],
    ["systems", "POS", "POS system"],
    ["printing", "T-shirt printing"],
  ]},
].map((g) => ({
  title: g.title,
  links: g.links.map(([slug, item, label]) => ({ label: label || item, to: itemPath(by(slug), item) })),
}));