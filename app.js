const NOMIVA_SUPABASE_URL = "https://jlhburbewrofhyxlgmsd.supabase.co";
const NOMIVA_SUPABASE_KEY = sb_publishable_X7sWKa0ghxOokQWyVDHXcg_z8l5pXnZ

const nomivaDB = window.supabase.createClient(
  NOMIVA_SUPABASE_URL,
  NOMIVA_SUPABASE_KEY
);

document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form");
alert("NOMIVA JavaScript loaded and form detected: " + forms.length);
  forms.forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const data = new FormData(form);
      const values = Object.fromEntries(data.entries());

      const service = (
        values.service_type ||
        form.dataset.service ||
        "travel_support"
      );

      const allowedServices = [
        "airport_transfer",
        "hotel",
        "local_experience",
        "tourist_sim",
        "medical_assistance",
        "travel_support"
      ];

      if (!allowedServices.includes(service)) {
        alert("Please select a valid service.");
        return;
      }

      const customerName =
        values.customer_name || values.name || "";
      const customerEmail =
        values.customer_email || values.email || "";

      if (!customerName.trim() || !customerEmail.trim()) {
        alert("Please enter your name and email.");
        return;
      }

      const button = form.querySelector(
        'button[type="submit"], input[type="submit"]'
      );

      if (button) {
        button.disabled = true;
        button.textContent = "Submitting...";
      }

      const booking = {
        service_type: service,
        customer_name: customerName.trim(),
        customer_email: customerEmail.trim(),
        customer_phone: values.customer_phone || values.phone || null,
        destination: values.destination || null,
        arrival_date: values.arrival_date || null,
        departure_date: values.departure_date || null,
        guests: values.guests ? Number(values.guests) : null,
        flight_number: values.flight_number || null,
        special_requests: values.special_requests || values.message || null,
        status: "pending"
      };

      try {
        const { data: saved, error } = await nomivaDB
          .from("bookings")
          .insert(booking)
         
      

        if (error) throw error;

        form.reset();

        alert(
         
  "Your NOMIVA request has been received! We will contact you soon."
);
 
        );
      } catch (error) {
        console.error("NOMIVA booking error:", error);
        alert(
          "We couldn't submit your request. Please try again."
        );
      } finally {
        if (button) {
          button.disabled = false;
          button.textContent = "Submit Request";
        }
      }
    });
  });
});
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
menuBtn?.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menuBtn.textContent = open ? '×' : '☰';
});
mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-service]').forEach(button => {
  button.addEventListener('click', () => {
    const select = document.getElementById('serviceSelect');
    const requested = button.dataset.service;
    const option = [...select.options].find(o => o.text.toLowerCase() === requested.toLowerCase());
    if (option) select.value = option.value;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
});

// Preselect a service when a visitor arrives from a dedicated service page.
const requestedService = new URLSearchParams(window.location.search).get('service');
if (requestedService) {
  const serviceField = document.getElementById('serviceSelect');
  if (serviceField) serviceField.value = requestedService;
}

document.getElementById('enquiryForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`NOMIVA enquiry: ${data.get('service')}`);
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nMessage:\n${data.get('message') || 'Not provided'}`
  );
  // Replace this placeholder with an email address you control before launch.
  const supportEmail = 'hello@nomiva.com';
  document.getElementById('formStatus').textContent = 'Opening your email app. Please review and send the enquiry.';
  window.location.href = `mailto:${supportEmail}?subject=${subject}&body=${body}`;
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(err => console.log('Service worker registration failed:', err));
  });
}

// Offer installation when the browser supports the PWA install prompt.
let deferredInstallPrompt = null;
const installPrompt = document.getElementById('installPrompt');
const installBtn = document.getElementById('installBtn');
const dismissInstall = document.getElementById('dismissInstall');
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installPrompt) installPrompt.hidden = false;
});
installBtn?.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  if (installPrompt) installPrompt.hidden = true;
});
dismissInstall?.addEventListener('click', () => { if (installPrompt) installPrompt.hidden = true; });
window.addEventListener('appinstalled', () => { if (installPrompt) installPrompt.hidden = true; });
