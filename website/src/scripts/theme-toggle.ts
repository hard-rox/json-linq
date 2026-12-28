const key = 'jsonlinq-color-scheme';
const button = document.querySelector<HTMLButtonElement>('.theme-toggle')!;
const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')!;
const system = matchMedia('(prefers-color-scheme: dark)');

function apply(theme: string | null) {
  meta.content = theme === 'light' || theme === 'dark' ? theme : 'light dark';
}

// Storage throws when site data is blocked; the toggle still works for the current page.
function restore() {
  try {
    apply(localStorage.getItem(key));
  } catch {}
}

button.addEventListener('click', () => {
  const preferred = system.matches ? 'dark' : 'light';
  const shown = meta.content === 'light dark' ? preferred : meta.content;
  const next = shown === 'dark' ? 'light' : 'dark';
  // Matching the system again means "follow the system", so nothing is stored.
  const override = next === preferred ? null : next;
  apply(override);
  try {
    if (override) localStorage.setItem(key, override);
    else localStorage.removeItem(key);
  } catch {}
});

addEventListener('storage', (event) => {
  if (event.key === key) apply(event.newValue);
});
// Pages restored from the back/forward cache miss storage events.
addEventListener('pageshow', (event) => {
  if (event.persisted) restore();
});
button.hidden = false;

export {};
