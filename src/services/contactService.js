/**
 * Contact form submission service.
 *
 * Future Google Sheets integration:
 *  1. Deploy the script in /google-apps-script/Code.gs as a Web App.
 *  2. Set VITE_GOOGLE_SCRIPT_URL in a local `.env` file or in Netlify environment variables.
 *
 * The Web App URL is a public endpoint (not a secret). Never put API keys or
 * private credentials in frontend code — anything prefixed with VITE_ is bundled
 * into the public JavaScript.
 */

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

export const isContactIntegrationEnabled = Boolean(GOOGLE_SCRIPT_URL);

export async function submitContactForm(data) {
  if (!isContactIntegrationEnabled) {
    // Demo mode: simulate a network request so the UI flow can be tested.
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { ok: true, demo: true };
  }

  const body = new URLSearchParams({
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    message: data.message,
    submittedAt: new Date().toISOString(),
  });

  // Apps Script Web Apps do not return CORS headers for simple POSTs,
  // so `no-cors` is used; the response is opaque but the data is stored.
  await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    body,
  });

  return { ok: true, demo: false };
}
