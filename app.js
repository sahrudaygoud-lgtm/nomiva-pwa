const SUPABASE_URL = "https://jlhburbewrofhyxlgmsd.supabase.co";
const SUPABASE_KEY = "sb_publishable_X7sWKa0ghxOokQWyVDHXcg_z8l5pXnZ";

// If the Supabase library fails to load, the rest of the site still works.
const db = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

// Dropdown text -> value saved in the database
const SERVICE_CODES = {
  "Airport transfer": "airport_transfer",
  "Hotels and stays": "hotel",
  "Local experiences": "local_experience",
  "SIM and connectivity": "tourist_sim",
  "Medical assistance": "medical_assistance",
  "General travel support": "travel_support"
};

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

function setMenu(open) {
  mobileNav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuBtn.textContent = open ? "×" : "☰";
}

menuBtn?.addEventListener("click", () => setMenu(!mobileNav.classList.contains("open")));
mobileNav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Preselect service from ?service=...
const serviceSelect = document.getElementById("serviceSelect");
const requested = new URLSearchParams(window.location.search).get("service");
if (serviceSelect && SERVICE_CODES[requested]) serviceSelect.value = requested;

// Enquiry form
const form = document.getElementById("enquiryForm");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const status = document.getElementById("formStatus");
  const button = form.querySelector('button[type="submit"]');
  const data = new FormData(form);

  const name = (data.get("name") || "").trim();
  const email = (data.get("email") || "").trim();
  const message = (data.get("message") || "").trim();
  const service = SERVICE_CODES[data.get("service")];

  if (!name || !email || !service) {
    status.textContent = "Please enter your name, email and service.";
    return;
  }

  const originalLabel = button.innerHTML;
  button.disabled = true;
  button.textContent = "Submitting...";
  status.textContent = "";

  try {
    if (!db) throw new Error("Supabase library did not load");

    const { error } = await db.from("bookings").insert({
      service_type: service,
      customer_name: name,
      customer_email: email,
      special_requests: message || null,
      status: "pending"
    });

    if (error) throw error;

    form.reset();
    status.textContent = "Your NOMIVA request has been received! We will contact you soon.";
  } catch (error) {
    console.error("NOMIVA booking error:", error);
    status.textContent = "We couldn't submit your request. Please try again.";
  } finally {
    button.disabled = false;
    button.innerHTML = originalLabel;
  }
});

// Offline support
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch((err) => console.log("Service worker registration failed:", err));
  });
}

// Install app prompt
let installEvent = null;
const installPrompt = document.getElementById("installPrompt");

function hideInstall() {
  if (installPrompt) installPrompt.hidden = true;
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installEvent = event;
  if (installPrompt) installPrompt.hidden = false;
});

document.getElementById("installBtn")?.addEventListener("click", async () => {
  if (!installEvent) return;
  installEvent.prompt();
  await installEvent.userChoice;
  installEvent = null;
  hideInstall();
});

document.getElementById("dismissInstall")?.addEventListener("click", hideInstall);
window.addEventListener("appinstalled", hideInstall);
