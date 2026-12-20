import "./style.css";
import { navbar, footer } from "./components.js";

// ---------- SETTINGS (edit these) ----------
const ENDPOINT = ""; // your form/API URL. Leave empty to test without sending.
const WHATSAPP = "234XXXXXXXXXX"; // your WhatsApp number, no + or spaces
const ABA = ["Ariaria", "Ngwa Road", "Aba Main Market", "Osisioma", "Eziama", "Asa Road", "Faulks Road", "Port Harcourt Road", "Umuahia Road", "Other (add in landmark)"];
// To add a city, add a new line below with its areas.
const CITIES = {
  Awka: ["Awka Central", "Amawbia", "Nibo", "Nise", "Okpuno", "Ifite", "Umuokpu", "Other (add in landmark)"],
  Ilorin: ["Tanke", "Fate", "GRA", "Ganmo", "Sango", "Taiwo Road", "Offa Garage", "Unity", "Adewole", "Other (add in landmark)"],
  Lagos: ["Ikeja", "Yaba", "Surulere", "Oshodi", "Mushin", "Maryland", "Gbagada", "Festac", "Apapa", "Victoria Island", "Lekki", "Ajah", "Ikorodu", "Alimosho", "Other (add in landmark)"],
};

// ---------- STYLES USED OFTEN ----------
const inputCls = "min-h-12 w-full rounded-md border-[1.5px] border-gray-300 bg-white p-3 outline-none focus:border-gold aria-[invalid=true]:border-red-700";
const labelCls = "mb-1.5 block text-sm font-semibold";
const btnPri = "min-h-12 rounded-md border-2 border-brand bg-brand px-6 font-semibold text-white hover:bg-emerald-900 disabled:cursor-wait disabled:opacity-60";
const btnSec = "min-h-12 rounded-md border-2 border-brand px-6 font-semibold text-brand";
const editBtn = "rounded-md border-2 border-brand px-3 py-1 text-sm font-semibold text-brand";

// ---------- FORM PIECES ----------
const options = (list, first) =>
  `<option value="">${first}</option>` + list.map((o) => `<option>${o}</option>`).join("");

const serviceCard = (value, title, desc, est) => `
  <label class="relative mb-3 block cursor-pointer rounded-lg border-2 border-gray-300 bg-white py-4 pl-14 pr-4 has-[:checked]:border-brand has-[:checked]:bg-amber-50 has-[:checked]:shadow-[inset_6px_0_0_var(--color-gold)]">
    <input type="radio" name="service" value="${value}" class="absolute left-4 top-5 h-5 w-5 accent-brand" />
    <b class="block text-lg">${title}</b>
    <small class="block text-gray-600">${desc}</small>
    <em class="mt-1.5 inline-block text-sm font-semibold not-italic">${est}</em>
  </label>
`;

const person = (p, addrLabel, areaLabel) => `
  <div>
    <label class="${labelCls}" for="${p}_name">Full name</label>
    <input class="${inputCls}" id="${p}_name" name="${p}_name" autocomplete="name" data-req />
  </div>
  <div>
    <label class="${labelCls}" for="${p}_phone">Phone number</label>
    <input class="${inputCls}" id="${p}_phone" name="${p}_phone" type="tel" inputmode="tel" placeholder="0803 000 0000" data-req data-tel />
    <label class="mt-2 flex items-start gap-2.5 text-sm">
      <input type="checkbox" name="${p}_wa" value="Yes" class="mt-0.5 h-5 w-5 flex-none accent-brand" />This is a WhatsApp number
    </label>
  </div>
  <div>
    <label class="${labelCls}" for="${p}_addr">${addrLabel}</label>
    <input class="${inputCls}" id="${p}_addr" name="${p}_addr" data-req />
  </div>
  <div>
    <label class="${labelCls}" for="${p}_area">${areaLabel}</label>
    <select class="${inputCls}" id="${p}_area" name="${p}_area" data-req></select>
  </div>
  <div class="md:col-span-2">
    <label class="${labelCls}" for="${p}_land">Nearest landmark <span class="font-normal text-gray-500">(optional)</span></label>
    <input class="${inputCls}" id="${p}_land" name="${p}_land" placeholder="e.g. Opposite First Bank" />
  </div>
`;

const sections = [
  `<section data-title="Delivery service">
    <h2 class="mb-4 text-2xl font-bold text-brand">Choose your delivery service</h2>
    ${serviceCard("Aba Local Delivery", "Aba Local Delivery", "Pickup and delivery within Aba.", "Est. same day")}
    ${serviceCard("Interstate Delivery", "Aba to Another City", "Pickup in Aba and doorstep delivery in another state.", "Est. 1 to 3 days")}
    <div id="cityBox" hidden class="mb-3">
      <label class="${labelCls}" for="city">Delivery city</label>
      <select class="${inputCls}" id="city" name="city">${options(Object.keys(CITIES), "Select city")}</select>
    </div>
    <p class="mt-1 text-sm text-red-700" id="e-service"></p>
  </section>`,

  `<section data-title="Sender information">
    <h2 class="mb-4 text-2xl font-bold text-brand">Sender information</h2>
    <div class="grid gap-4 md:grid-cols-2">${person("s", "Pickup address", "Pickup area")}</div>
  </section>`,

  `<section data-title="Recipient information">
    <h2 class="mb-4 text-2xl font-bold text-brand">Recipient information</h2>
    <div class="grid gap-4 md:grid-cols-2">${person("r", "Delivery address", "Destination area")}</div>
  </section>`,

  `<section data-title="Parcel information">
    <h2 class="mb-4 text-2xl font-bold text-brand">Parcel information</h2>
    <div class="grid gap-4 md:grid-cols-2">
      <div class="md:col-span-2">
        <label class="${labelCls}" for="p_desc">Parcel description</label>
        <textarea class="${inputCls} min-h-24" id="p_desc" name="p_desc" data-req placeholder="e.g. Two boxes of children's clothing"></textarea>
      </div>
      <div>
        <label class="${labelCls}" for="p_cat">Parcel category</label>
        <select class="${inputCls}" id="p_cat" name="p_cat" data-req>${options(["Documents", "Clothing and fabrics", "Footwear and bags", "Electronics", "Food items", "Cosmetics", "Other"], "Select category")}</select>
      </div>
      <div>
        <label class="${labelCls}" for="p_wt">Estimated weight</label>
        <select class="${inputCls}" id="p_wt" name="p_wt" data-req>${options(["Under 2 kg", "2 to 5 kg", "5 to 10 kg", "10 to 20 kg", "Over 20 kg"], "Select weight")}</select>
      </div>
      <div>
        <label class="${labelCls}" for="p_qty">Parcel quantity</label>
        <input class="${inputCls}" id="p_qty" name="p_qty" type="number" min="1" max="50" value="1" data-req />
      </div>
      <div class="md:col-span-2">
        <label class="${labelCls}" for="p_note">Special handling instructions <span class="font-normal text-gray-500">(optional)</span></label>
        <textarea class="${inputCls} min-h-24" id="p_note" name="p_note" placeholder="e.g. Fragile, keep upright"></textarea>
      </div>
    </div>
    <p class="mt-4 rounded-r-md border-l-4 border-gold bg-amber-50 px-4 py-3 text-sm"><b>Prohibited items:</b> For safety and legal compliance, PanAfriq cannot accept cash, electronic
  gadgets (such as phones and laptops), illegal drugs and controlled
  substances, flammable or explosive materials, illegal goods, weapons, live
  animals, or perishable items that spoil within 48 hours.
  Parcels containing other restricted items may be declined at pickup.
  For questions about a specific item, please contact us before booking.
</p></p>
  </section>`,

  `<section data-title="Pickup preferences">
    <h2 class="mb-4 text-2xl font-bold text-brand">Pickup preferences</h2>
    <div class="grid gap-4 md:grid-cols-2">
      <div>
        <label class="${labelCls}" for="d_date">Preferred pickup date</label>
        <input class="${inputCls}" id="d_date" name="d_date" type="date" data-req />
        <p class="mt-1.5 text-sm text-gray-600">Pickups run Monday to Saturday.</p>
      </div>
      <div>
        <label class="${labelCls}" for="d_time">Preferred pickup time</label>
        <select class="${inputCls}" id="d_time" name="d_time" data-req>${options(["Morning (8am to 12pm)", "Afternoon (12pm to 4pm)", "Evening (4pm to 6pm)"], "Select a time window")}</select>
      </div>
      <div class="md:col-span-2">
        <label class="${labelCls}" for="d_note">Additional instructions <span class="font-normal text-gray-500">(optional)</span></label>
        <textarea class="${inputCls} min-h-24" id="d_note" name="d_note" placeholder="e.g. Call when you arrive at the gate"></textarea>
      </div>
    </div>
  </section>`,

  `<section data-title="Review and submit">
    <h2 class="mb-4 text-2xl font-bold text-brand">Review your booking</h2>
    <div id="summary"></div>
    <p class="rounded-r-md border-l-4 border-gold bg-amber-50 px-4 py-3 text-sm">We will confirm your price before pickup. Payment details are shared when we contact you.</p>
    <div class="mt-4">
      <label class="flex items-start gap-2.5">
        <input type="checkbox" id="terms" name="terms" class="mt-0.5 h-5 w-5 flex-none accent-brand" />
        <span>I agree to the <a href="#" class="font-semibold underline">Terms of Service</a> and <a href="#" class="font-semibold underline">Privacy Policy</a>, and I have permission to share the recipient's details.</span>
      </label>
      <p class="mt-1 text-sm text-red-700" id="e-terms"></p>
    </div>
  </section>`,
];

// ---------- PAGE ----------
const page = () => `
  <main class="mx-auto max-w-3xl px-4 pb-16 pt-8">
    <h1 class="text-3xl font-extrabold text-brand md:text-4xl">Book a delivery</h1>
    <p class="mt-2 max-w-xl text-gray-600">Arrange a parcel pickup and delivery with PanAfriq. Provide your collection details, recipient information and parcel description to get started. It takes about 3 minutes.</p>

    <div id="app">
      <div id="bar" class="mb-2 mt-6 flex gap-1.5" aria-hidden="true"></div>
      <p id="stepname" class="mb-5 font-semibold text-gray-600" aria-live="polite"></p>
      <form id="f" novalidate>
        <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="absolute -left-[9999px]" />
        ${sections.join("")}
        <div class="mt-7 flex justify-between gap-3">
          <button type="button" id="back" class="${btnSec}">Back</button>
          <button type="button" id="next" class="${btnPri}">Continue</button>
        </div>
      </form>
    </div>

    <div id="done" hidden tabindex="-1" class="mt-6 rounded-lg border bg-white p-7">
      <h2 class="text-2xl font-bold text-brand">Booking request received</h2>
      <div id="ref" class="my-3 inline-block rounded-md bg-brand px-4 py-1.5 text-3xl font-bold text-gold"></div>
      <p class="text-gray-700">Keep this reference number. We will call or WhatsApp you on <b id="dphone"></b> to confirm your price and pickup time.</p>
      <p class="mt-4"><a href="/booking.html" class="${btnSec} inline-block py-3">Book another delivery</a></p>
    </div>

    <p class="mt-9 text-sm text-gray-600">Need help? WhatsApp us on <a href="https://wa.me/${WHATSAPP}" class="font-semibold text-brand underline">+2348127352769</a>.</p>
  </main>
`;

document.querySelector("#booking").innerHTML = navbar() + page() + footer();

// ---------- BEHAVIOR ----------
const $ = (s) => document.querySelector(s);
const form = $("#f");
const secs = [...form.querySelectorAll("section")];
let cur = 0;

const svc = () => {
  const c = form.querySelector("[name=service]:checked");
  return c ? c.value : "";
};

const fill = (id, list) => {
  $(id).innerHTML = options(list, "Select area");
};
fill("#s_area", ABA);
fill("#r_area", ABA);

// choosing a service
form.addEventListener("change", (e) => {
  if (e.target.name === "service") {
    const inter = svc() === "Interstate Delivery";
    $("#cityBox").hidden = !inter;
    $("#city").toggleAttribute("data-req", inter);
    $("#city").value = "";
    fill("#r_area", inter ? [] : ABA);
  }
  if (e.target.id === "city") fill("#r_area", CITIES[e.target.value] || []);
});

// earliest pickup date = today
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
$("#d_date").min = today.toISOString().slice(0, 10);

// show or clear an error under a field
function setErr(el, msg) {
  let p = el.parentNode.querySelector(`[data-err="${el.id}"]`);
  if (!p) {
    p = document.createElement("p");
    p.dataset.err = el.id;
    p.className = "mt-1 text-sm text-red-700";
    el.insertAdjacentElement("afterend", p);
  }
  p.textContent = msg;
  el.setAttribute("aria-invalid", msg ? "true" : "false");
}

// validate the current step
function check() {
  const sec = secs[cur];
  let ok = true;
  let first = null;
  const bad = (el, msg) => {
    ok = false;
    setErr(el, msg);
    if (!first) first = el;
  };

  if (cur === 0) {
    if (!svc()) {
      ok = false;
      $("#e-service").textContent = "Choose a delivery service to continue.";
      first = form.querySelector("[name=service]");
    } else {
      $("#e-service").textContent = "";
    }
  }

  sec.querySelectorAll("[data-req]").forEach((el) => {
    const v = el.value.trim();
    setErr(el, "");
    if (!v) return bad(el, "This field is required.");
    if (el.hasAttribute("data-tel") && !/^(\+234|0)[789][01]\d{8}$/.test(v.replace(/[\s-]/g, "")))
      return bad(el, "Enter a valid Nigerian number, e.g. 08030000000.");
    if (el.type === "number" && (+v < 1 || +v > 50)) return bad(el, "Enter a quantity from 1 to 50.");
    if (el.type === "date") {
      if (v < el.min) return bad(el, "Choose today or a later date.");
      if (new Date(v + "T12:00").getDay() === 0) return bad(el, "We do not pick up on Sundays. Choose another day.");
    }
  });

  if (first) first.focus();
  return ok;
}

// review screen
const esc = (s) => {
  const t = document.createElement("div");
  t.textContent = s;
  return t.innerHTML;
};

function summary() {
  const v = (n) => (form.elements[n] ? form.elements[n].value.trim() : "");
  const blk = (title, step, rows) => `
    <div class="mb-3 rounded-lg border bg-white p-4">
      <header class="mb-1.5 flex items-center justify-between">
        <h3 class="font-semibold">${title}</h3>
        <button type="button" data-go="${step}" class="${editBtn}">Edit</button>
      </header>
      <dl class="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 text-sm">
        ${rows.filter((r) => r[1]).map((r) => `<dt class="text-gray-600">${r[0]}</dt><dd class="break-words">${esc(r[1])}</dd>`).join("")}
      </dl>
    </div>`;
  const who = (p) => [
    ["Name", v(p + "_name")],
    ["Phone", v(p + "_phone") + (form.elements[p + "_wa"].checked ? " (WhatsApp)" : "")],
    ["Address", v(p + "_addr")],
    ["Area", v(p + "_area")],
    ["Landmark", v(p + "_land")],
  ];
  $("#summary").innerHTML =
    blk("Delivery service", 0, [["Service", svc()], ["Destination city", v("city")]]) +
    blk("Sender", 1, who("s")) +
    blk("Recipient", 2, who("r")) +
    blk("Parcel", 3, [["Description", v("p_desc")], ["Category", v("p_cat")], ["Weight", v("p_wt")], ["Quantity", v("p_qty")], ["Handling", v("p_note")]]) +
    blk("Pickup", 4, [["Date", v("d_date")], ["Time", v("d_time")], ["Instructions", v("d_note")]]);
}

// show one step
function show(i) {
  cur = i;
  secs.forEach((s, n) => (s.hidden = n !== i));
  $("#bar").innerHTML = secs.map((_, n) => `<i class="h-1.5 flex-1 rounded ${n <= i ? "bg-brand" : "bg-gray-300"}"></i>`).join("");
  $("#stepname").textContent = `Step ${i + 1} of ${secs.length}: ${secs[i].dataset.title}`;
  $("#back").style.visibility = i ? "visible" : "hidden";
  $("#next").textContent = i === secs.length - 1 ? "Submit Booking Request" : "Continue";
  if (i === secs.length - 1) summary();
  window.scrollTo({ top: 0 });
}

$("#back").onclick = () => show(cur - 1);
$("#summary").addEventListener("click", (e) => {
  const g = e.target.getAttribute("data-go");
  if (g !== null) show(+g);
});

$("#next").onclick = () => {
  if (!check()) return;
  if (cur < secs.length - 1) return show(cur + 1);

  const terms = $("#terms");
  const err = $("#e-terms");
  if (!terms.checked) {
    err.textContent = "Please accept the terms to submit your request.";
    terms.focus();
    return;
  }
  err.textContent = "";
  if (form.elements.website.value) return; // spam trap

  const btn = $("#next");
  btn.disabled = true;
  btn.textContent = "Sending...";

  const ref = "PA-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  const data = new FormData(form);
  data.append("reference", ref);
  data.append("service_selected", svc());

  const finish = () => {
    $("#app").hidden = true;
    $("#ref").textContent = ref;
    $("#dphone").textContent = form.elements.s_phone.value;
    const done = $("#done");
    done.hidden = false;
    done.focus();
    window.scrollTo({ top: 0 });
  };

  if (!ENDPOINT) return setTimeout(finish, 600);
  fetch(ENDPOINT, { method: "POST", body: data })
    .then((r) => {
      if (!r.ok) throw 0;
      finish();
    })
    .catch(() => {
      btn.disabled = false;
      btn.textContent = "Submit Booking Request";
      err.textContent = "We could not send your request. Check your connection and try again.";
    });
};

show(0);

// mobile menu
const menuBtn = $("#menu-btn");
const menu = $("#mobile-menu");
if (menuBtn && menu) {
  menuBtn.onclick = () => menu.classList.toggle("hidden");
  menu.querySelectorAll("a").forEach((a) => (a.onclick = () => menu.classList.add("hidden")));
}