// contact-supabase.ts
// This version uses the Supabase CDN global "supabase" object
declare const supabase: any;

// Replace with your own Supabase project URL & anon key
const SUPABASE_URL = 'https://fbdfplhkvzwdekugdtqs.supabase.co';
const SUPABASE_KEY = 'sb_publishable_X-ut_axXq99EpXAN4wMLkw_r1iaXPFl';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  const messages = document.getElementById("form-messages") as HTMLDivElement | null;

  if (!form || !messages) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = (form.querySelector('[name="name"]') as HTMLInputElement).value.trim();
    const email = (form.querySelector('[name="email"]') as HTMLInputElement).value.trim();
    const message = (form.querySelector('[name="message"]') as HTMLTextAreaElement).value.trim();

    const errors: string[] = [];
    if (!name) errors.push("Please enter your name.");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Please enter a valid email.");
    if (!message) errors.push("Please enter a message.");

    if (errors.length > 0) {
      messages.innerHTML = `<div class="error">${errors.join("<br>")}</div>`;
      return;
    }

    try {
      const { error } = await supabaseClient.from('contact_messages').insert([{ name, email, message }]);
      if (error) {
        messages.innerHTML = `<div class="error">Error: ${error.message}</div>`;
      } else {
        messages.innerHTML = `<div class="success">Thanks ${name}, your message has been saved!</div>`;
        form.reset();
      }
    } catch (err) {
      messages.innerHTML = `<div class="error">Unexpected error occurred. Please try again later.</div>`;
      console.error(err);
    }
  });
});