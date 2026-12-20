// All page copy lives here. First person singular only.
// Never write "Felix" on its own: always "Sir Felix".
import {
  Monitor, Terminal, FileText, Palette, Wrench,
  Facebook, Instagram, MessageCircle, AtSign,
  Music2, BarChart3, Receipt, Layers,
} from "lucide-react";

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

export const content = {
  hero: {
    title: "Fixing IT/Laptop problems",
    accent: "For you, your friends and your relatives, not forgetting your office",
    line: "I'm Sir Felix. When you have IT issues, I'm the guy you call.",
    alt: "Sir Felix holding his flyer",
    waMessage: "Hi Sir Felix, I need help with IT: ",
  },
  it: {
    id: "it-services",
    tagline: "Keep your system running",
    title: "IT services in Nairobi",
    items: [
      { icon: Monitor, label: "Windows installation and upgrades" },
      { icon: Terminal, label: "Linux installation and upgrades" },
      { icon: FileText, label: "Microsoft Office: Word, Excel, PowerPoint, Outlook and more" },
      { icon: Palette, label: "Everyday software: Adobe apps, browsers, antivirus, drivers, PDF tools and more" },
      { icon: Wrench, label: "Slow, stuck or broken computer? Fixed." },
    ],
    ask: "Need a different software? Ask me. Call or WhatsApp",
    note: "Genuine software only. Licences are separate from my installation service.",
    cta: "Ask me about IT",
    waMessage: "Hi Sir Felix, I need help with IT: ",
  },
  websites: {
    id: "websites",
    tagline: "Grow your online presence",
    title: "Website design in Nairobi",
    line: "Business, corporate, educational, portfolio and more.",
    question: "What kind of website do you want?",
    types: ["Business", "Corporate", "School or college", "Portfolio", "Online shop", "Other"],
    cta: "Tell me what you want",
    pick: "Pick a type first",
  },
  gov: {
    id: "government",
    tagline: "Skip the queue and the confusion",
    title: "Government services and portals",
    line: "I'll help you apply, register and fix problems on the portals.",
    // Confirm current portal names before launch.
    portals: ["eCitizen", "KRA iTax", "HELB", "SHA", "NSSF", "KUCCPS", "Business registration"],
    note: "Your details stay private. I only use them for your application.",
    warn: "Never send passwords or ID numbers through this website. We sort that on WhatsApp or in person.",
    cta: "Request a government service",
    waMessage: "Hi Sir Felix, I need help with a government service: ",
  },
  systems: {
    id: "business-systems",
    tagline: "Streamline your business",
    title: "Business systems in Nairobi",
    cards: [
      { icon: Receipt, name: "POS", line: "Sell, track stock, see daily sales." },
      { icon: Layers, name: "ERP", line: "Run sales, stock, staff and records in one place." },
    ],
    cta: "Ask about a system for your business",
    waMessage: "Hi Sir Felix, I want a business system: ",
  },
  ads: {
    id: "ads",
    tagline: "Reach more people",
    title: "Ads that bring you clients",
    blocks: [
      {
        name: "Meta ads",
        line: "Get clients where your customers already scroll.",
        icons: [
          { icon: Facebook, label: "Facebook" },
          { icon: Instagram, label: "Instagram" },
          { icon: MessageCircle, label: "WhatsApp" },
          { icon: AtSign, label: "Threads" },
        ],
      },
      { name: "TikTok ads", line: "Run through TikTok Business Manager.", icons: [{ icon: Music2, label: "TikTok" }] },
      { name: "Google ads and analytics", line: "Be found when people search. Know what is working.", icons: [{ icon: BarChart3, label: "Analytics" }] },
    ],
    closing: "I run your ads and report what they bring in.",
    cta: "Get more clients",
    waMessage: "Hi Sir Felix, I want to run ads for my business.",
  },
  printing: {
    id: "printing",
    tagline: "Wear your brand",
    title: "Printing",
    // Only list what Sir Felix can actually deliver.
    items: [
      { name: "T-shirt printing", image: u("photo-1521572163474-6864f9cf17ab") },
      { name: "Hoodie printing", image: u("photo-1556821840-3a63f95609a7") },
      { name: "Cap printing", image: u("photo-1588850561407-ed78c282e89b") },
      { name: "Mug printing", image: u("photo-1514228742587-6b1558fcca3d") },
      { name: "Bag printing", image: u("photo-1544816155-12df9643f363") },
    ],
    cta: "Ask for a quote",
    waMessage: "Hi Sir Felix, I need printing: ",
  },
  ai: {
    id: "ai",
    tagline: "Work smarter",
    title: "AI and automation services",
    line: "Custom AI assistants and tools connected to your business apps.",
    cta: "Tell me what you want to automate",
    waMessage: "Hi Sir Felix, I want to automate: ",
  },
  final: {
    line: "For you, your friends and your relatives, when you have IT issues, I'm the guy you call.",
    cta: "WhatsApp me",
    waMessage: "Hi Sir Felix, I need help with IT: ",
  },
  nav: [
    ["IT services", "#it-services"], ["Websites", "#websites"], ["Government", "#government"],
    ["Business systems", "#business-systems"], ["Ads", "#ads"], ["Printing", "#printing"], ["AI", "#ai"],
  ],
};