import "./style.css";
import { navbar, footer } from "./components.js";
const services = [
  {
    id: "same-day",
    title: "Local-Parcel Delivery",
    tag: "Local service",
    text: "Need something moved across town, and quickly? Tell us where to collect and where to drop off. A vetted rider arrives at your location, picks up your package and brings it straight to the recipient."
  },
  {
    id: "business",
    title: "Business Deliveries",
    tag: "Commercial service",
    text: "Your shop deserves your full attention, not a trip to the transport park. Arrange a pickup from your store, and we’ll route each order to your buyers."
  },
  {
    id: "intercity",
    title: "Interstate Delivery",
    tag: "Regional ",
    text: "Selling to a buyer in another state, or sending something to family far away? We collect from your address, coordinate the long-haul transfer and make sure the parcel reaches its recipient."
  },

  // add a comma after the } above, then write two more:
  // business (Business Deliveries) and intercity (Intercity Delivery)
];
const steps = [
  { title: "Place your booking", text: "Enter the pickup point, the receiver's address and your parcel details." },
  { title: "We dispatch a rider", text: "An approved PanAfriq rider is assigned to collect your consignment." },
  { title: "Your shipment moves", text: "We manage transport and coordination while it travels toward its destination" },
  { title: "Handover confirmed", text: "Once the recipient receives it, we confirm completion." },
];
const routes = ["Aba", "Aba → Lagos", "Aba → Awka", "Aba → Ilorin"];
const routeMap = `
  <svg viewBox="0 0 360 300" role="img" aria-label="Delivery routes from Aba to Lagos, Awka and Ilorin" class="mx-auto w-full max-w-sm">
    <g fill="none" stroke="#c9961a" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round">
      <path d="M250 200 C 190 250, 100 250, 44 200"/>
      <path d="M250 200 C 130 190, 90 140, 84 84"/>
      <path d="M250 200 C 270 160, 250 130, 228 98"/>
    </g>
    <g fill="#c9961a">
      <circle cx="44" cy="200" r="7"/>
      <circle cx="84" cy="84" r="7"/>
      <circle cx="228" cy="98" r="7"/>
    </g>
    <circle cx="250" cy="200" r="11" fill="#fff"/>
    <circle cx="250" cy="200" r="4" fill="#0b3d2e"/>
    <g fill="#fff" font-size="15" font-weight="600">
      <text x="24" y="228">Lagos</text>
      <text x="64" y="66">Ilorin</text>
      <text x="206" y="78">Awka</text>
      <text x="228" y="232">Aba</text>
    </g>
    <text x="228" y="250" fill="#a9c4b6" font-size="12">Pickup hub</text>
  </svg>
`;
const hero = () => `
  <section class="bg-brand px-4 py-16 text-white md:py-20">
    <div class="mx-auto max-w-6xl">
      <h1 class="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">Delivery solutions designed around you.</h1>
      <p class="mt-5 max-w-xl text-lg text-green-100">From a gift for a relative to stock for your customers, PanAfriq collects at your doorstep and carries every item safely to its destination. No queues, no motor parks, no guesswork. Just a dependable courier that treats your cargo as its own, whether it’s travelling across town or across state lines.</p>
    </div>
    ${routeMap}
  </section>
`;
const serviceRows = () => `
  <section class="mx-auto max-w-6xl px-4 py-12">
  <h2 class="mb-2 text-3xl font-bold text-brand md:text-4xl">Delivery Services</h2>
    <p class="mb-6 text-gray-600">Three ways to move your goods, each built to save you time and effort.</p>
    ${services.map((s) => `
      <article id="${s.id}" class="scroll-mt-20 grid gap-4 border-b py-8  last:border-b-0 md:grid-cols-2"> 
        <div>
          <h2 class="text-2xl font-bold text-brand">${s.title}</h2>
          <span class="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-sm">${s.tag}</span>
        </div>
        <p class="text-gray-700">${s.text}</p>
      </article>`).join("")}
  </section>
`;
const howItWorks = () => `
  <section class="border-y bg-white px-4 py-16">
    <div class="mx-auto max-w-6xl">
      <h2 class="text-3xl font-bold text-brand">How it works</h2>
      <div class="mt-10 grid gap-8 md:grid-cols-4">
        ${steps.map((s, i) => `
          <div class="border-t-4 border-gray-200 pt-4">
            <div class="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand font-bold text-white">${i + 1}</div>
            <h3 class="text-lg font-bold text-brand">${s.title}</h3>
            <p class="mt-2 text-sm text-gray-600">${s.text}</p>
          </div>`).join("")}
      </div>
    </div>
  </section>
`;
const coverage = () => `
  <section class="mx-auto max-w-6xl px-4 py-16">
    <div class="grid gap-10 md:grid-cols-2">
      <div>
        <h2 class="text-3xl font-bold text-brand">Where we operate</h2>
        <p class="mt-2 text-gray-600">Pickups start in Aba, with interstate routes to three cities.</p>
        <p class="mt-5 border-l-4 border-gold pl-4 text-gray-600">We're growing steadily, but routes beyond these aren't available yet. Check back soon as we expand.</p>
      </div>
      <div class="overflow-hidden rounded-lg border bg-white">
        <div class="bg-brand px-5 py-3 font-semibold text-white">Route</div>
        ${routes.map((r) => `<div class="border-b px-5 py-4 font-bold last:border-b-0">${r}</div>`).join("")}
      </div>
    </div>
  </section>
`;
const cta = () => `
  <section id="book" class="bg-gold px-4 py-16 text-center">
    <h2 class="text-3xl font-extrabold text-gray-900 md:text-4xl">Have something to send?</h2>
    <p class="mx-auto mt-3 max-w-md text-lg text-gray-900">Let PanAfriq handle the journey from pickup to delivery.</p>
    <a href="#" class="mt-6 inline-block rounded-md bg-gray-900 px-8 py-3 font-semibold text-white hover:bg-gray-700">Book a Delivery</a>
  </section>
`;
document.querySelector("#service").innerHTML =
  navbar() +
  hero() +
  serviceRows() +
  howItWorks() +
  coverage() +
  cta();
footer();

const btn = document.querySelector("#menu-btn");
const menu = document.querySelector("#mobile-menu");

if (btn && menu) {
  btn.onclick = () => menu.classList.toggle("hidden");
  menu.querySelectorAll("a").forEach((a) => (a.onclick = () => menu.classList.add("hidden")));
}
