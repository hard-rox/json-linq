const button = document.querySelector<HTMLButtonElement>('button[command="--copy"]')!;
const status = button.previousElementSibling!;
const target = document.getElementById(button.getAttribute('commandfor')!)!;
let timer: number;

async function copy() {
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(target.textContent!.trim());
    status.textContent = 'Copied';
  } catch {
    status.textContent = 'Copy failed';
  }
  timer = window.setTimeout(() => (status.textContent = ''), 2000);
}

// `command` events do not bubble, so listen on the target; older browsers get a click handler.
if ('CommandEvent' in window) target.addEventListener('command', copy);
else button.addEventListener('click', copy);
button.hidden = false;

export {};
