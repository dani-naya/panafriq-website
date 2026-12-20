import "./style.css";
import { navbar, footer } from "./components.js";

// ---------- DATA ----------
const journeySteps = [
  "Pickup from your shop or location",
  "PanAfriq manages every stage",
  "Delivery to your recipient",
];

const story = [
  "PanAfriq began with a simple observation: sending goods should not mean piecing together several transport arrangements.",
  "While speaking with traders at Ariaria Market in Aba, we learned how much effort goes into sending goods to customers in other states. A trader typically carries parcels to a motor park or transport company, arranges the shipment personally, and leaves the recipient to organise collection at the other end.",
  "We set out to change that. With PanAfriq, a trader or individual requests a pickup from their shop or another specified location, and the parcel is delivered directly to the recipient. Rather than simply connecting customers to available transport providers, we take ownership of the entire shipment.",
];

const offers = [
  { title: "Local delivery", text: "Parcel collection and delivery within our service areas." },
  { title: "Interstate delivery", text: "Parcels delivered between our connected locations through approved delivery partners." },
  { title: "Business delivery", text: "Support for retailers and commercial businesses sending goods from their premises to their customers." },
];

const principles = [
  { title: "Accountability", text: "We take responsibility for every booking from collection through to completion. Each shipment has a clear record and regular delivery updates, so you always know where your parcel stands." },
  { title: "Convenience", text: "You deal with one company and one booking process. There are no motor parks to visit and no separate arrangements to make at either end." },
  { title: "Coordination", text: "Customers, delivery partners and transportation providers work through one organised process, so senders never have to chase separate parties." },
];

// ---------- SECTIONS ----------
const hero = () => `
  <section class="bg-brand px-4 py-16 text-white md:py-20">
    <div class="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
      <div>
        <h1 class="text-4xl font-extrabold leading-tight md:text-5xl">Connecting businesses and individuals through better delivery solutions.</h1>
        <p class="mt-6 text-lg text-green-100">PanAfriq is a parcel collection and delivery company serving individuals, retailers and businesses. One booking covers pickup, transportation and delivery to your recipient, and one company stays responsible for your parcel from start to finish.</p>
      </div>
      <img src="/panAriq bus.jpeg" alt="PanAfriq rider and delivery van" class="aspect-[4/3] w-full rounded-md border-b-4 border-gold bg-white object-cover" />
        Photo: a PanAfriq rider collecting a parcel from a customer
      </div>
    </div>
  </section>
`;

const journeyStrip = () => `
  <section class="border-b bg-gray-50 px-4 py-8">
    <div class="mx-auto flex max-w-6xl flex-col items-start gap-0 md:flex-row md:items-center">
      ${journeySteps.map((step, i) => `
        ${i > 0 ? `<div class="ml-6 h-6 border-l-4 border-dashed border-gold md:ml-0 md:h-auto md:min-w-6 md:flex-1 md:border-l-0 md:border-t-4"></div>` : ""}
        <div class="max-w-52 rounded border-2 px-4 py-3 text-sm font-semibold ${i === 1 ? "border-brand bg-brand text-white" : "border-emerald-800 bg-white"}">${step}</div>`).join("")}
    </div>
  </section>
`;

const ourStory = () => `
  <section class="border-b px-4 py-16 md:py-20">
    <div class="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
      <div>
        <h2 class="text-3xl font-bold text-brand md:text-4xl">Our Story</h2>
        <div class="mt-4 h-1 w-12 bg-gold"></div>
      </div>
      <div class="space-y-4 text-gray-700">
        ${story.map((p) => `<p>${p}</p>`).join("")}
      </div>
    </div>
  </section>
`;

const photoBand = () => `
  <section>
    <img src="/sorting.jpeg" alt="Parcels sorted and loaded for dispatch" class="h-60 w-full object-cover md:h-72" />
  </section>
`;

const whatWeDo = () => `
  <section class="border-b px-4 py-16 md:py-20">
    <div class="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
      <div>
        <h2 class="text-3xl font-bold text-brand md:text-4xl">What We Do</h2>
        <div class="mt-4 h-1 w-12 bg-gold"></div>
      </div>
      <div class="text-gray-700">
        <p>Based in Aba, Abia State, we provide:</p>
        <ul class="my-6 space-y-5">
          ${offers.map((o) => `
            <li class="border-l-4 border-gold pl-4">
              <strong class="block text-lg text-gray-900">${o.title}</strong>
              <span class="text-gray-600">${o.text}</span>
            </li>`).join("")}
        </ul>
        <p>Every shipment is managed centrally by PanAfriq, from booking to final handover. Our network is growing, and the routes we currently serve are listed on our <a href="/service.html" class="font-semibold text-brand underline">Services page</a>.</p>
      </div>
    </div>
  </section>
`;

const approach = () => `
  <section class="border-b px-4 py-16 md:py-20">
    <div class="mx-auto max-w-6xl">
      <h2 class="text-3xl font-bold text-brand md:text-4xl">Our Approach</h2>
      <div class="mt-10 grid gap-6 md:grid-cols-3">
        ${principles.map((p) => `
          <div class="border-t-4 border-gold bg-gray-50 p-7">
            <h3 class="mb-2 text-lg font-bold text-brand">${p.title}</h3>
            <p class="text-gray-600">${p.text}</p>
          </div>`).join("")}
      </div>
    </div>
  </section>
`;

const missionVision = () => `
  <section class="bg-brand px-4 py-16 text-white md:py-20">
    <div class="mx-auto max-w-6xl">
      <h2 class="text-3xl font-bold md:text-4xl">Our Mission and Vision</h2>
      <div class="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h3 class="mb-2 text-lg font-bold text-gold">Mission</h3>
          <p class="text-xl text-green-100">To make parcel delivery more accessible and convenient for individuals and businesses.</p>
        </div>
        <div>
          <h3 class="mb-2 text-lg font-bold text-gold">Vision</h3>
          <p class="text-xl text-green-100">To build a dependable delivery network that grows route by route, connects communities across Nigeria, and in time extends to other African markets.</p>
        </div>
      </div>
    </div>
  </section>
`;

// ---------- RENDER ----------
document.querySelector("#about").innerHTML =
  navbar() +
  hero() +
  journeyStrip() +
  ourStory() +
  photoBand() +
  whatWeDo() +
  approach() +
  missionVision() +
  footer();

// ---------- BEHAVIOR ----------
const btn = document.querySelector("#menu-btn");
const menu = document.querySelector("#mobile-menu");
if (btn && menu) {
  btn.onclick = () => menu.classList.toggle("hidden");
  menu.querySelectorAll("a").forEach((a) => (a.onclick = () => menu.classList.add("hidden")));
}