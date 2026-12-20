// Single source of truth for the portfolio: navbar menu + OurWork page.
// PROJECTS order = order on the OurWork page. Edit blurbs freely.
// Screenshots: by default a live screenshot service is used. To use your own,
// save an image in /public/work/ and set  image: "/work/smart-global.webp"  on the project.

export const CATEGORY_META = [
  { slug: "education-systems", title: "Education systems", icon: "GraduationCap",
    blurb: "School and college platforms for admissions, fees, results and learning." },
  { slug: "ecommerce", title: "E-commerce", icon: "ShoppingBag",
    blurb: "Online shops with catalogues, carts and checkout." },
  { slug: "corporate", title: "Corporate and mentorship", icon: "Building2",
    blurb: "Websites for organisations, academies and associations." },
  { slug: "portfolio-websites", title: "Portfolio websites", icon: "Globe",
    blurb: "Personal and professional sites that put one person's work first." },
  { slug: "business-systems", title: "Business systems", icon: "Store",
    blurb: "POS and stock systems. I can build more on request." },
];

export const PROJECTS = [
  { name: "Smart Global", category: "ecommerce", url: "https://www.smartglobal.co.ke/",
    blurb: "An online shop and content platform for Smart Global." },
  { name: "Fixly Kenya", category: "ecommerce", url: "https://www.fixlykenya.co.ke/",
    blurb: "A marketplace for phones and laptops." },
  { name: "Steve Onduto", category: "portfolio-websites", url: "https://www.steveonduto.com/",
    blurb: "A personal portfolio website." },
  { name: "Scholarly", category: "education-systems", url: "https://scholarly.co.ke/",
    blurb: "A school management platform for Kenyan CBC schools, with a portal for each part of the school." },
  { name: "College portal", category: "education-systems", url: "https://portal-beige-gamma.vercel.app/login",
    blurb: "A student portal for Kenyan colleges." },
  { name: "Rebuilders", category: "corporate", url: "https://rebuilders-international.com/",
    blurb: "The website for Rebuilders Mentorship Academy." },
  { name: "Catalystium Solutions", category: "corporate", url: "https://www.catalystiumsolutions.com/",
    blurb: "A corporate website for Catalystium Solutions." },
  { name: "Lebanon Technical Training College", category: "education-systems", url: "https://lebanonttc.co.ke/",
    blurb: "The website for Lebanon Technical Training College." },
  { name: "Federation Dawovodou", category: "corporate", url: "https://www.federationdawovodou.org/",
    blurb: "A website for Federation Dawovodou." },
  { name: "Kamson", category: "portfolio-websites", url: "https://www.kamson.co.ke/",
    blurb: "A portfolio website for Kamson." },
  { name: "Teopheel Traders POS", category: "business-systems", url: "https://teopheeltraders.co.ke/",
    blurb: "A point-of-sale system for Teopheel Traders." },
];

// Derived: the navbar menu reads this shape.
export const WORK_CATEGORIES = CATEGORY_META.map((c) => ({
  ...c,
  projects: PROJECTS.filter((p) => p.category === c.slug),
}));

export const workPath = (cat) => `/our-work#${cat.slug}`;

// Live screenshot of the site (first load can take a few seconds), unless you set p.image
export const shot = (p) =>
  p.image || `https://s0.wp.com/mshots/v1/${encodeURIComponent(p.url)}?w=1400&h=900`;