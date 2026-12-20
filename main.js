import "./style.css";
import { navbar, footer } from "./components.js";

const van = "/panAriq bus.jpeg";

const icon = (paths) =>
  `<svg class="mx-auto h-10 w-10 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

const services = [
  {
    title: "Local Parcel Delivery",
    text: "Local deliveries arrived same day, fast & reliable.",
    icon: icon(`<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>`),
  },
  {
    title: "Business Deliveries",
    text: "Bulk and corporate deliveries for businesses.",
    icon: icon(`<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>`),
  },
  {
    title: "Interstate Delivery",
    text: "Reliable deliveries across cities and states.",
    icon: icon(`<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>`),
  },
];

const hero = () => `
  <section id="home" class="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-14 md:grid-cols-2 md:pt-20">
    <div>
      <p class="text-sm font-semibold tracking-[0.25em] text-gold">PANAFRIQ LOGISTICS</p>
      <h1 class="mt-3 text-4xl font-extrabold leading-tight text-brand md:text-6xl">We Move It. We Deliver It.</h1>
      <p class="mt-4 text-lg text-gray-700">Fast, reliable delivery across Nigeria.</p>
      <div class="mt-8 flex flex-wrap gap-4">
        <a href="#track" class="rounded-md border border-gold px-6 py-3 font-semibold text-gold hover:bg-gold hover:text-white">Track Parcel</a>
      </div>
    </div>
    <img src="${van}" alt="PanAfriq delivery van and rider" class="w-full mix-blend-multiply" />
  </section>
`;

const trackBox = () => `
  <section id="track" class="relative z-10 mx-auto -mt-4 max-w-xl px-4">
    <form id="track-form" class="rounded-xl bg-white p-6 text-center shadow-xl">
      <h2 class="text-xl font-bold text-brand">Track Your Parcel</h2>
      <div class="mt-4 flex flex-col gap-3 sm:flex-row">
        <input id="tracking-input" required placeholder="Enter Tracking Number"
          class="flex-1 rounded-md border border-gray-300 px-4 py-2.5 outline-none focus:border-gold" />
        <button class="rounded-md bg-gold px-6 py-2.5 font-semibold text-white hover:bg-gold-dark">Track Now</button>
      </div>
      <p id="track-msg" class="mt-3 hidden text-sm text-gray-600"></p>
    </form>
  </section>
`;

const whatWeDeliver = () => `
  <section id="services" class="mt-12">
    <h2 class="pb-6 text-center text-3xl font-bold text-brand">What We Deliver</h2>
    <div class="bg-brand px-4 py-10">
      <div class="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        ${services.map((s) => `
          <div class="rounded-lg bg-white p-6 text-center">
            ${s.icon}
            <h3 class="mt-3 text-xl font-bold text-brand">${s.title}</h3>
            <p class="mt-2 text-sm text-gray-700">${s.text}</p>
          </div>`).join("")}
      </div>
    </div>
  </section>
`;

document.documentElement.classList.add("scroll-smooth");
document.querySelector("#app").innerHTML =
  navbar() + hero() + trackBox() + whatWeDeliver() + footer();

const btn = document.querySelector("#menu-btn");
const menu = document.querySelector("#mobile-menu");
if (btn && menu) {
  btn.onclick = () => menu.classList.toggle("hidden");
  menu.querySelectorAll("a").forEach((a) => (a.onclick = () => menu.classList.add("hidden")));
}

document.querySelector("#track-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = document.querySelector("#track-msg");
  const id = document.querySelector("#tracking-input").value.trim();
  msg.textContent = `Tracking for ${id} is coming soon.`;
  msg.classList.remove("hidden");
});