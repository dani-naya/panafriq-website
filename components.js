const logo = "/palogo.jpeg";
const bus = "/panAriq bus.jpeg";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/service.html" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Track", href: "/#track" },
  { name: "Contact", href: "/#contact" },
];
const footerColumns = [
  {
    title: "Services",
    items: [
      { name: "Same-Day Parcel", href: "/service.html#same-day" },
      { name: "Business Deliveries", href: "/service.html#business" },
      { name: "Intercity Delivery", href: "/service.html#intercity" },
    ],
  },
  {
    title: "Company",
    items: [
      { name: "About Us", href: "/about.html" },
      { name: "Careers", href: "#" },
      { name: "FAQs", href: "#" },
    ],
  },
  {
    title: "Contact",
    items: [
      { name: "peacebenduru@gmail.com", href: "mailto:peacebenduru@gmail.com" },
      { name: "+234 8127352769", href: "tel:+2348127352769" },
      { name: "Lagos, Festac, Nigeria", href: "https://www.google.com/maps/search/?api=1&query=Festac+Lagos+Nigeria" },
    ],
  },
];
export const navbar = () => `
  <header class="sticky top-0 z-50 bg-white shadow-md">
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
      <a href="/"><img src="${logo}" alt="PanAfriq Logistics" class="h-12 w-auto" /></a>
      <ul class="hidden items-center gap-10 font-semibold md:flex">
        ${navLinks.map((l) => `<li><a href="${l.href}" class="hover:text-gold">${l.name}</a></li>`).join("")}
      </ul>
      <a href="/booking.html" class="hidden rounded-md bg-gold px-5 py-2.5 font-semibold text-white hover:bg-gold-dark md:block">Book Delivery</a>
      <button id="menu-btn" class="text-3xl md:hidden" aria-label="Open menu">☰</button>
    </nav>
    <ul id="mobile-menu" class="hidden flex-col gap-4 border-t px-4 py-4 font-semibold md:hidden">
      ${navLinks.map((l) => `<li><a href="${l.href}">${l.name}</a></li>`).join("")}
    </ul>
  </header>
`;

export const footer = () => `
  <footer id="contact" class="bg-gray-100 px-4 py-10">
    <div class="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
      <div>
        <img src="${logo}" alt="PanAfriq Logistics" class="h-14 w-auto" />
        <p class="mt-3 text-xs text-gray-600">© ${new Date().getFullYear()} PanAfriq Logistics. All rights reserved.</p>
      </div>
      ${footerColumns.map((c) => `
        <div>
          <h3 class="font-bold text-brand">${c.title}</h3>
          <ul class="mt-2 space-y-1 text-sm text-gray-700">
           ${c.items.map((i) => `<li><a href="${i.href}" class="hover:text-gold">${i.name}</a></li>`).join("")}
          </ul>
        </div>`).join("")}
    </div>
  </footer>
`;